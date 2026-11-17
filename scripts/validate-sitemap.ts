/**
 * Phase 9 — sitemap.xml vs approved route list (source + built artifact).
 * Run: npx tsx scripts/validate-sitemap.ts
 * (npm run validate:sitemap)
 *
 * Requires `out/sitemap.xml` from a production build for artifact checks.
 * Source-level invariants always run.
 */
import { existsSync, readFileSync } from 'fs'
import path from 'path'
import { siteConfig } from '../lib/metadata'
import { getSitemapUrls, SITEMAP_EXCLUDED_PATHS } from '../lib/site-urls'
import { ROBOTS_DISALLOW } from '../lib/robots-policy.mjs'

type Issue = { severity: 'error' | 'warning'; message: string }
const issues: Issue[] = []

function error(message: string) {
  issues.push({ severity: 'error', message })
}
function warn(message: string) {
  issues.push({ severity: 'warning', message })
}

const APEX = 'https://a1pslandscape.com'
const PREVIEW_HOSTS = ['preview.a1pslandscape.com', 'localhost', '127.0.0.1']

console.log('\n=== Sitemap validation ===\n')

if (siteConfig.url !== APEX) {
  error(`siteConfig.url must be ${APEX} (got ${siteConfig.url})`)
}

const expected = getSitemapUrls()
const expectedSet = new Set(expected)

if (expected.length < 50) {
  error(`Approved sitemap URL list looks truncated (${expected.length})`)
} else {
  console.log(`  ✓ Approved route list: ${expected.length} URLs`)
}

for (const url of expected) {
  if (!url.startsWith(`${APEX}/`) && url !== APEX) {
    error(`Approved URL not on production apex: ${url}`)
  }
  if (url.includes('www.')) {
    error(`Approved URL must not use www: ${url}`)
  }
  for (const host of PREVIEW_HOSTS) {
    if (url.includes(host)) {
      error(`Approved URL must not include ${host}: ${url}`)
    }
  }
  for (const banned of SITEMAP_EXCLUDED_PATHS) {
    if (url === `${APEX}${banned}` || url.endsWith(banned)) {
      error(`Approved list includes excluded path ${banned}: ${url}`)
    }
  }
}

// Disallow paths from robots policy must not be in sitemap allow-list
for (const disallow of ROBOTS_DISALLOW as string[]) {
  const asPath = disallow.endsWith('/') ? disallow.slice(0, -1) : disallow
  if (!asPath || asPath === '/api') continue
  const hit = expected.find((u) => {
    const p = u.replace(APEX, '') || '/'
    return p === asPath || p.startsWith(`${asPath}/`)
  })
  if (hit) {
    error(`Sitemap allow-list includes robots-disallowed path: ${hit}`)
  }
}

const outPath = path.resolve('out/sitemap.xml')
if (!existsSync(outPath)) {
  warn('out/sitemap.xml missing — skip artifact parity (run npm run build first)')
} else {
  const xml = readFileSync(outPath, 'utf-8')

  if (!xml.includes('<?xml') || !xml.includes('<urlset')) {
    error('sitemap.xml is not a valid urlset document')
  } else {
    console.log('  ✓ sitemap.xml has xml + urlset')
  }

  if (xml.includes('https://www.a1pslandscape.com')) {
    error('Built sitemap.xml contains www host')
  }
  for (const host of PREVIEW_HOSTS) {
    if (xml.includes(host)) {
      error(`Built sitemap.xml contains ${host}`)
    }
  }

  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())
  if (locs.length === 0) {
    error('Built sitemap.xml has no <loc> entries')
  }

  const locSet = new Set(locs)
  for (const url of expected) {
    if (!locSet.has(url)) {
      error(`Built sitemap missing approved URL: ${url}`)
    }
  }
  for (const url of locs) {
    if (!expectedSet.has(url)) {
      error(`Built sitemap has unexpected URL (not in approved list): ${url}`)
    }
    if (!url.startsWith(APEX)) {
      error(`Built sitemap loc not on apex: ${url}`)
    }
  }

  for (const banned of SITEMAP_EXCLUDED_PATHS) {
    if (xml.includes(`<loc>${APEX}${banned}</loc>`)) {
      error(`Built sitemap includes excluded path ${banned}`)
    }
  }

  // Redirect-like aliases that must not be indexed as canonical sitemap entries
  for (const alias of ['/sitemap_index.xml', '/page-sitemap.xml', 'preview.a1pslandscape.com']) {
    if (xml.includes(alias)) {
      error(`Built sitemap must not reference ${alias}`)
    }
  }

  console.log(`  ✓ Built loc count ${locs.length} matches approved set size ${expected.length}`)
}

const errors = issues.filter((i) => i.severity === 'error')
const warnings = issues.filter((i) => i.severity === 'warning')
for (const issue of issues) {
  console.log(`  ${issue.severity === 'error' ? '✗' : '⚠'} ${issue.message}`)
}
if (issues.length === 0) console.log('  ✓ No issues')
console.log(`\n--- Summary ---\n  Errors: ${errors.length}\n  Warnings: ${warnings.length}\n`)
process.exit(errors.length > 0 ? 1 : 0)
