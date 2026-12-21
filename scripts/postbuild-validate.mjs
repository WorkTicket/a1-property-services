import { readFileSync, existsSync, readdirSync } from 'fs'
import path from 'path'

const OUT_DIR = path.resolve('out')
const SITE_URL = 'https://a1pslandscape.com'

let errors = 0
let warnings = 0

function error(msg) { console.error(`  ✗ ${msg}`); errors++ }
function warn(msg) { console.warn(`  ⚠ ${msg}`); warnings++ }
function ok(msg) { console.log(`  ✓ ${msg}`) }

function extractTitle(content) {
  const match = content.match(/<title>([^<]+)<\/title>/i)
  return match?.[1] || null
}

function extractH1s(content) {
  const h1s = content.match(/<h1[^>]*>[\s\S]*?<\/h1>/gi)
  return h1s?.map((h) => h.replace(/<[^>]+>/g, '').replace(/&#?\w+;/g, ' ').trim()).filter(Boolean) || []
}

function extractMetaDescription(content) {
  const match = content.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["'][^>]*>/i)
  return match?.[1] || null
}

function extractCanonical(content) {
  const match = content.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i)
  return match?.[1] || null
}

function extractLinks(content) {
  const links = new Set()
  const regex = /<a[^>]+href=["']([^"']+)["'][^>]*>/gi
  let match
  while ((match = regex.exec(content)) !== null) {
    const href = match[1]
    if (href && !href.startsWith('#') && !href.startsWith('tel:') && !href.startsWith('mailto:') && !href.startsWith('http') && !href.startsWith('data:')) {
      links.add(href)
    }
  }
  return [...links]
}

function extractStructuredData(content) {
  const matches = content.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([^<]+)<\/script>/gi)
  const schemas = []
  for (const m of matches) {
    try { schemas.push(JSON.parse(m[1])) } catch {}
  }
  return schemas
}

function pathToUrl(filePath) {
  let relative = path.relative(OUT_DIR, filePath).replace(/\\/g, '/')
  if (relative === 'index.html') return '/'
  if (relative.endsWith('/index.html')) return '/' + relative.slice(0, -10)
  if (relative.endsWith('.html')) return '/' + relative.slice(0, -5)
  return '/' + relative
}

async function main() {
  if (!existsSync(OUT_DIR)) {
    console.error('Build output directory not found. Run `npm run build` first.')
    process.exit(1)
  }

  function findHtml(dir) {
    const results = []
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name)
      if (entry.isDirectory()) {
        results.push(...findHtml(fullPath))
      } else if (entry.name.endsWith('.html')) {
        results.push(fullPath)
      }
    }
    return results
  }
  const htmlFiles = findHtml(OUT_DIR).map((f) => ({ url: pathToUrl(f), filePath: f }))

  console.log(`\nValidating ${htmlFiles.length} pages...\n`)

  // Google Ads / GA4 tag must be in HTML source for Tag Assistant & Ads scanners
  const homeHtmlPath = path.join(OUT_DIR, 'index.html')
  if (existsSync(homeHtmlPath)) {
    const homeHtml = readFileSync(homeHtmlPath, 'utf-8')
    const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || 'AW-16919310135'
    const gaId = process.env.NEXT_PUBLIC_GA_ID || 'G-1Z3THZSWP8'
    if (homeHtml.includes(`googletagmanager.com/gtag/js?id=${adsId}`) || homeHtml.includes(`googletagmanager.com/gtag/js?id=${gaId}`)) {
      ok(`Google tag script present (gtag/js)`)
    } else {
      error(`Homepage missing googletagmanager.com/gtag/js — Google Ads cannot verify the tag`)
    }
    if (homeHtml.includes(adsId) && homeHtml.includes(`gtag('config','${adsId}')`)) {
      ok(`Google Ads config present (${adsId})`)
    } else if (homeHtml.includes(adsId)) {
      warn(`Ads ID ${adsId} found but gtag('config') may be missing or reformatted`)
    } else {
      error(`Homepage missing Google Ads ID ${adsId} — set NEXT_PUBLIC_GOOGLE_ADS_ID and rebuild`)
    }
    if (homeHtml.includes(gaId)) {
      ok(`GA4 ID present (${gaId})`)
    } else {
      warn(`Homepage missing GA4 ID ${gaId}`)
    }
  }

  const titles = {}
  const descriptions = {}
  const allInternalLinks = {}
  const allPages = new Set(htmlFiles.map((f) => f.url))

  for (const { url: urlPath, filePath } of htmlFiles) {
    const content = readFileSync(filePath, 'utf-8')
    const title = extractTitle(content)
    const h1s = extractH1s(content)
    const canonical = extractCanonical(content)
    const links = extractLinks(content)
    const schemas = extractStructuredData(content)
    const desc = extractMetaDescription(content)

    // Title checks
    if (!title) {
      error(`${urlPath}: Missing <title>`)
    } else {
      titles[urlPath] = title
      if (title.length > 85) {
        warn(`${urlPath}: Title too long (${title.length} chars): "${title}"`)
      }
      if (title.length < 10) {
        warn(`${urlPath}: Title too short (${title.length} chars)`)
      }
    }

    // Description checks
    if (!desc) {
      error(`${urlPath}: Missing meta description`)
    } else {
      descriptions[urlPath] = desc
      if (desc.length > 160) {
        warn(`${urlPath}: Description too long (${desc.length} chars)`)
      }
      if (desc.length < 50) {
        warn(`${urlPath}: Description too short (${desc.length} chars)`)
      }
    }

    // H1 checks
    if (h1s.length === 0) {
      error(`${urlPath}: Missing <h1>`)
    } else if (h1s.length > 1) {
      warn(`${urlPath}: Multiple <h1> tags (${h1s.length}): ${h1s.join(', ')}`)
    }

    // Canonical check
    if (!canonical) {
      warn(`${urlPath}: Missing canonical URL`)
    }

    // Structured data check
    if (schemas.length === 0) {
      warn(`${urlPath}: No JSON-LD structured data`)
    }

    // Collect internal links
    allInternalLinks[urlPath] = links
  }

  // Duplicate titles
  const titleEntries = Object.entries(titles)
  const titleCounts = {}
  for (const [, t] of titleEntries) {
    titleCounts[t] = (titleCounts[t] || 0) + 1
  }
  for (const [t, count] of Object.entries(titleCounts)) {
    if (count > 1) {
      const pages = titleEntries.filter(([, v]) => v === t).map(([k]) => k)
      warn(`Duplicate title "${t}" on: ${pages.join(', ')}`)
    }
  }

  // Duplicate descriptions
  const descEntries = Object.entries(descriptions)
  const descCounts = {}
  for (const [, d] of descEntries) {
    descCounts[d] = (descCounts[d] || 0) + 1
  }
  for (const [d, count] of Object.entries(descCounts)) {
    if (count > 1) {
      const pages = descEntries.filter(([, v]) => v === d).map(([k]) => k)
      warn(`Duplicate description on: ${pages.join(', ')}`)
    }
  }

  // Build set of all page paths (without trailing slash)
  const allPagePaths = new Set(Array.from(allPages).map((p) => p.replace(/\/$/, '') || '/'))

  // Broken internal links
  let brokenLinks = 0
  for (const [source, links] of Object.entries(allInternalLinks)) {
    for (const link of links) {
      let normalized = link.split('#')[0].replace(/\/$/, '')
      if (normalized === '') normalized = '/'
      if (normalized.startsWith('/') && !allPagePaths.has(normalized) && !normalized.startsWith('/images/') && !normalized.startsWith('/_next/')) {
        error(`Broken link on ${source}: ${link}`)
        brokenLinks++
      }
    }
  }

  // Orphan pages
  const linkedPages = new Set(['/'])
  for (const links of Object.values(allInternalLinks)) {
    for (const link of links) {
      let normalized = link.replace(/\/$/, '')
      if (normalized === '') normalized = '/'
      if (normalized.startsWith('/')) {
        linkedPages.add(normalized)
      }
    }
  }
  for (const page of allPages) {
    const normalized = page.replace(/\/$/, '') || '/'
    if (!linkedPages.has(normalized) && normalized !== '/') {
      const dir = path.dirname(normalized)
      if (dir !== '/' && !linkedPages.has(dir)) {
        warn(`Orphan page: ${page}`)
      }
    }
  }

  // Phase 2 — location leakage / route↔metadata association (city hubs + city×service)
  const CITY_NAMES = {
    'cedar-falls': 'Cedar Falls',
    waterloo: 'Waterloo',
    hudson: 'Hudson',
    evansdale: 'Evansdale',
    'la-porte-city': 'La Porte City',
    'elk-run-heights': 'Elk Run Heights',
    dunkerton: 'Dunkerton',
    waverly: 'Waverly',
    denver: 'Denver',
    jesup: 'Jesup',
    parkersburg: 'Parkersburg',
    dike: 'Dike',
  }
  const citySlugs = Object.keys(CITY_NAMES)

  console.log('\nLocation association checks...')
  for (const { url: urlPath, filePath } of htmlFiles) {
    const parts = urlPath.split('/').filter(Boolean)
    if (parts.length === 0) continue

    let intendedCitySlug = null
    let pageKind = null
    if (parts.length === 1 && citySlugs.includes(parts[0])) {
      intendedCitySlug = parts[0]
      pageKind = 'city_hub'
    } else if (parts.length === 2 && citySlugs.includes(parts[0])) {
      intendedCitySlug = parts[0]
      pageKind = 'city_service'
    } else {
      continue
    }

    const intendedName = CITY_NAMES[intendedCitySlug]
    const content = readFileSync(filePath, 'utf-8')
    const title = extractTitle(content) || ''
    const h1s = extractH1s(content)
    const h1 = h1s[0] || ''
    const desc = extractMetaDescription(content) || ''
    const canonical = extractCanonical(content) || ''

    // Title / H1 must name the intended city (primary location signal)
    if (!title.includes(intendedName)) {
      error(`${urlPath}: Title missing intended city "${intendedName}": "${title}"`)
    }
    if (h1 && !h1.includes(intendedName)) {
      error(`${urlPath}: H1 missing intended city "${intendedName}": "${h1}"`)
    }
    if (desc && !desc.includes(intendedName) && intendedCitySlug !== 'cedar-falls') {
      // CF-framed shared descriptions are a known IMPROVE item; still flag non-CF misses as errors
      error(`${urlPath}: Meta description missing intended city "${intendedName}"`)
    }

    // Canonical must match route path (host may be apex)
    if (canonical) {
      try {
        const canonPath = new URL(canonical).pathname.replace(/\/$/, '') || '/'
        const routePath = urlPath.replace(/\/$/, '') || '/'
        if (canonPath !== routePath) {
          error(`${urlPath}: Canonical path "${canonPath}" does not match route "${routePath}"`)
        }
      } catch {
        warn(`${urlPath}: Canonical is not a valid URL: ${canonical}`)
      }
    }

    // City hubs must not regenerate the old shared BHC-only trust blurb as primary local proof
    if (pageKind === 'city_hub' && intendedCitySlug !== 'cedar-falls') {
      const trustLeak =
        /Based in Cedar Falls, Iowa\.\s*We know Black Hawk County soil/i.test(content) ||
        /reliable service in Cedar Falls, Waterloo, and Black Hawk County/i.test(content)
      if (trustLeak) {
        error(
          `${urlPath}: Location leakage — shared CF/BHC trust copy on non-CF city hub (use getCityTrustPoints)`,
        )
      }
    }
  }

  // Phase 3 — technical SEO: duplicate meta across /services/{slug} vs /{city}/{slug},
  // thank-you robots, sitemap indexability, no self-serving AggregateRating, HTTPS apex canonicals
  console.log('\nTechnical SEO metadata checks...')
  const serviceDescBySlug = {}
  const serviceTitleBySlug = {}
  for (const { url: urlPath, filePath } of htmlFiles) {
    const parts = urlPath.split('/').filter(Boolean)
    if (parts[0] === 'services' && parts.length === 2) {
      const content = readFileSync(filePath, 'utf-8')
      serviceDescBySlug[parts[1]] = extractMetaDescription(content)
      serviceTitleBySlug[parts[1]] = extractTitle(content)
    }
  }
  for (const { url: urlPath, filePath } of htmlFiles) {
    const parts = urlPath.split('/').filter(Boolean)
    if (parts.length === 2 && CITY_NAMES[parts[0]] && parts[1] !== undefined) {
      const serviceSlug = parts[1]
      const content = readFileSync(filePath, 'utf-8')
      const desc = extractMetaDescription(content)
      const title = extractTitle(content)
      if (serviceDescBySlug[serviceSlug] && desc && desc === serviceDescBySlug[serviceSlug]) {
        error(`${urlPath}: Exact meta description duplicate of /services/${serviceSlug}`)
      }
      if (serviceTitleBySlug[serviceSlug] && title && title === serviceTitleBySlug[serviceSlug]) {
        error(`${urlPath}: Exact meta title duplicate of /services/${serviceSlug}`)
      }
    }

    const content = readFileSync(filePath, 'utf-8')
    const canonical = extractCanonical(content)
    if (canonical) {
      if (!canonical.startsWith('https://a1pslandscape.com')) {
        error(`${urlPath}: Canonical must use HTTPS apex host, got ${canonical}`)
      }
      if (canonical.startsWith('https://www.')) {
        error(`${urlPath}: Canonical must not use www host: ${canonical}`)
      }
    }
    if (/"@type"\s*:\s*"HowTo"/.test(content)) {
      error(`${urlPath}: HowTo JSON-LD is not allowed`)
    }
    if (/"@type"\s*:\s*"FAQPage"/.test(content) && urlPath !== '/faqs') {
      error(`${urlPath}: FAQPage JSON-LD is only allowed on /faqs`)
    }
    if (urlPath.startsWith('/gallery/') && /"@type"\s*:\s*"Product"/.test(content)) {
      error(`${urlPath}: Fake Product JSON-LD is not allowed on gallery project pages`)
    }
    if (/Lawn Carein |Snow Removalin |Mowingin /.test(content)) {
      error(`${urlPath}: Concatenated H1 text detected`)
    }
    if (/AggregateRating/i.test(content) && /application\/ld\+json/i.test(content)) {
      // Allow mentions in comments/scripts only if not in JSON-LD — flag JSON-LD blocks
      const ldBlocks = content.match(/<script[^>]+application\/ld\+json[^>]*>[\s\S]*?<\/script>/gi) || []
      for (const block of ldBlocks) {
        if (/AggregateRating/i.test(block) || /"@type"\s*:\s*"Review"/i.test(block)) {
          error(`${urlPath}: Self-serving Review/AggregateRating JSON-LD is not allowed`)
        }
      }
    }
  }

  const thankYouPath = path.join(OUT_DIR, 'thank-you.html')
  if (existsSync(thankYouPath)) {
    const thankYouHtml = readFileSync(thankYouPath, 'utf-8')
    if (!/noindex/i.test(thankYouHtml)) {
      error('/thank-you: Missing noindex robots directive')
    }
  }

  const sitemapPath = path.join(OUT_DIR, 'sitemap.xml')
  if (existsSync(sitemapPath)) {
    const sitemap = readFileSync(sitemapPath, 'utf-8')
    if (sitemap.includes('/thank-you')) {
      error('sitemap.xml must not include noindex /thank-you')
    }
    if (sitemap.includes('https://www.a1pslandscape.com')) {
      error('sitemap.xml must use apex host, not www')
    }
    for (const banned of [
      '/retaining-wall-in-cedar-falls',
      '/paver-patio-installation',
      '/paver-driveway-cedar-falls',
      '/cedar-falls-water-features',
      '/landscaping-services-in-cedar-falls',
      '/cedar-falls/lawn-care',
      '/waverly',
    ]) {
      if (sitemap.includes(`<loc>https://a1pslandscape.com${banned}</loc>`)) {
        error(`sitemap.xml must not include consolidated path ${banned}`)
      }
    }
  }

  const robotsPath = path.join(OUT_DIR, 'robots.txt')
  if (existsSync(robotsPath)) {
    const robots = readFileSync(robotsPath, 'utf-8')
    if (!robots.includes('Sitemap: https://a1pslandscape.com/sitemap.xml')) {
      error('robots.txt must reference apex sitemap.xml')
    }
    if (!robots.includes('Disallow: /thank-you')) {
      error('robots.txt must disallow /thank-you')
    }
    if (!robots.includes('Disallow: /api/')) {
      error('robots.txt must disallow /api/')
    }
  }

  console.log(`\n--- Validation Complete ---`)
  console.log(`  Pages checked: ${htmlFiles.length}`)
  console.log(`  Errors: ${errors}`)
  console.log(`  Warnings: ${warnings}`)

  process.exit(errors > 0 ? 1 : 0)
}

main().catch(console.error)
