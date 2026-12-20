/**
 * Phase 3 — source-level metadata distinctness / accuracy checks.
 * Complements validate:location-data and postbuild HTML checks.
 *
 * Run: npx tsx scripts/validate-metadata.ts
 * (npm run validate:metadata)
 */
import { cities } from '../lib/cities'
import { allServices, getLegacyLandingPageHref } from '../lib/services'
import {
  buildCityServiceSeoFields,
  buildServicePageSeoFields,
  isLiveCityServiceRoute,
} from '../lib/location-service-registry'
import {
  serviceSeoOverrides,
  siteConfig,
  defaultOpenGraph,
  generatePageMetadata,
} from '../lib/metadata'
import { landscapingHubPage } from '../lib/landscaping-hub-page'

type Issue = { severity: 'error' | 'warning'; message: string }

const issues: Issue[] = []

function error(message: string) {
  issues.push({ severity: 'error', message })
}
function warn(message: string) {
  issues.push({ severity: 'warning', message })
}

// Apex host invariant
if (siteConfig.url !== 'https://a1pslandscape.com') {
  error(`siteConfig.url must be https://a1pslandscape.com (got ${siteConfig.url})`)
}

// Hub description length (SERP)
if (landscapingHubPage.description.length > 160) {
  error(
    `landscaping hub description too long (${landscapingHubPage.description.length} chars; max 160)`,
  )
}

const seenCityServiceTitles = new Map<string, string>()
const seenCityServiceDescs = new Map<string, string>()

for (const service of allServices) {
  if (getLegacyLandingPageHref(service.slug)) continue

  const serviceFields = buildServicePageSeoFields(service.slug)
  const override = serviceSeoOverrides[service.slug]
  const serviceTitle = override?.title ?? serviceFields.title
  const serviceDesc = override?.description ?? serviceFields.description

  if (!serviceTitle.toLowerCase().includes('cedar falls') && !serviceTitle.includes('Waterloo')) {
    warn(`/services/${service.slug} title lacks primary-area geography: ${serviceTitle}`)
  }
  if (serviceDesc.length > 160) {
    warn(`/services/${service.slug} description length ${serviceDesc.length} > 160`)
  }
  if (serviceDesc.length < 50) {
    error(`/services/${service.slug} description too short (${serviceDesc.length})`)
  }

  for (const city of cities) {
    if (!isLiveCityServiceRoute(city.slug, service.slug)) continue
    const cityFields = buildCityServiceSeoFields(city.slug, service.slug)

    if (cityFields.description === serviceDesc) {
      error(
        `Duplicate description: /services/${service.slug} === /${city.slug}/${service.slug}`,
      )
    }
    if (cityFields.title === serviceTitle) {
      error(`Duplicate title: /services/${service.slug} === /${city.slug}/${service.slug}`)
    }
    if (!cityFields.title.includes(city.name)) {
      error(`Title missing city on /${city.slug}/${service.slug}: ${cityFields.title}`)
    }
    if (!cityFields.description.includes(city.name)) {
      error(`Description missing city on /${city.slug}/${service.slug}`)
    }
    if (!cityFields.h1.includes(city.name)) {
      error(`H1 missing city on /${city.slug}/${service.slug}: ${cityFields.h1}`)
    }
    // County in default (non-authored) titles — distinct value beyond city-only swap
    if (cityFields.provenance === 'templated_interpolation' && !cityFields.title.includes(city.county)) {
      error(
        `Templated title should include county for distinct value: /${city.slug}/${service.slug}`,
      )
    }

    const titleKey = cityFields.title
    if (seenCityServiceTitles.has(titleKey)) {
      error(
        `Duplicate city×service title "${titleKey}" on /${city.slug}/${service.slug} and ${seenCityServiceTitles.get(titleKey)}`,
      )
    } else {
      seenCityServiceTitles.set(titleKey, `/${city.slug}/${service.slug}`)
    }

    const descKey = cityFields.description
    if (seenCityServiceDescs.has(descKey)) {
      error(
        `Duplicate city×service description on /${city.slug}/${service.slug} and ${seenCityServiceDescs.get(descKey)}`,
      )
    } else {
      seenCityServiceDescs.set(descKey, `/${city.slug}/${service.slug}`)
    }

    if (cityFields.description.length > 160) {
      error(`/${city.slug}/${service.slug} description length ${cityFields.description.length} > 160`)
    }
  }
}

// Open Graph / canonical production URL invariants (Phase 9)
// defaultOpenGraph may omit url (filled per-page via generatePageMetadata).
if (!siteConfig.url.startsWith('https://a1pslandscape.com') || siteConfig.url.includes('www.')) {
  error(`siteConfig.url must be apex production (got ${siteConfig.url})`)
}
if (!defaultOpenGraph.images || (Array.isArray(defaultOpenGraph.images) && defaultOpenGraph.images.length === 0)) {
  error('defaultOpenGraph.images must include at least one image')
}
if (defaultOpenGraph.url && (String(defaultOpenGraph.url).includes('www.') || !String(defaultOpenGraph.url).startsWith('https://a1pslandscape.com'))) {
  error(`defaultOpenGraph.url must use production apex when set (got ${defaultOpenGraph.url})`)
}

const samplePaths = [
  { path: '/', title: siteConfig.homeTitle, description: siteConfig.description },
  {
    path: '/services/lawn-care',
    title: serviceSeoOverrides['lawn-care']?.title ?? buildServicePageSeoFields('lawn-care').title,
    description:
      serviceSeoOverrides['lawn-care']?.description ?? buildServicePageSeoFields('lawn-care').description,
  },
  {
    path: '/waterloo',
    title: 'Landscaping Company in Waterloo, IA | A1 Property Services',
    description: 'Waterloo, IA landscaping company: walls, paver patios, lawn care & commercial sites. Free quote: (319) 464-1889.',
  },
  { path: '/contact', title: 'Contact', description: siteConfig.description },
]

for (const sample of samplePaths) {
  const meta = generatePageMetadata({
    title: sample.title,
    description: sample.description,
    path: sample.path,
  })
  const canonical = meta.alternates?.canonical
  const canonicalStr = typeof canonical === 'string' ? canonical : String(canonical ?? '')
  if (!canonicalStr.includes('a1pslandscape.com') || canonicalStr.includes('www.')) {
    error(`Canonical for ${sample.path} must be apex production URL (got ${canonicalStr})`)
  }
  if (meta.robots && typeof meta.robots === 'object' && 'index' in meta.robots && meta.robots.index === false) {
    error(`Unexpected noindex on indexable sample ${sample.path}`)
  }
  const ogUrl = meta.openGraph && 'url' in meta.openGraph ? String(meta.openGraph.url ?? '') : ''
  if (ogUrl && (ogUrl.includes('www.') || !ogUrl.startsWith('https://a1pslandscape.com'))) {
    error(`OG url for ${sample.path} must be apex production (got ${ogUrl})`)
  }
  if (!meta.openGraph || !('title' in meta.openGraph) || !meta.openGraph.title) {
    error(`Missing OG title for ${sample.path}`)
  }
  if (!meta.openGraph || !('description' in meta.openGraph) || !meta.openGraph.description) {
    error(`Missing OG description for ${sample.path}`)
  }
}

// thank-you must be noindex when generated
const thankYouMeta = generatePageMetadata({
  title: 'Thank You',
  description: 'Thanks for contacting A1 Property Services.',
  path: '/thank-you',
  noIndex: true,
})
if (
  !(
    thankYouMeta.robots === 'noindex' ||
    (typeof thankYouMeta.robots === 'object' && thankYouMeta.robots && 'index' in thankYouMeta.robots && thankYouMeta.robots.index === false)
  )
) {
  // Some helpers use robots: { index: false, follow: false }
  const robotsObj = thankYouMeta.robots
  const indexed =
    robotsObj === undefined ||
    robotsObj === 'index' ||
    (typeof robotsObj === 'object' && robotsObj && 'index' in robotsObj && robotsObj.index !== false)
  if (indexed) {
    error('thank-you metadata must request noindex')
  }
}

console.log('\n=== Metadata validation (source) ===\n')
const errors = issues.filter((i) => i.severity === 'error')
const warnings = issues.filter((i) => i.severity === 'warning')
for (const issue of issues) {
  console.log(`  ${issue.severity === 'error' ? '✗' : '⚠'} ${issue.message}`)
}
if (issues.length === 0) console.log('  ✓ No issues')
console.log(`\n--- Summary ---\n  Errors: ${errors.length}\n  Warnings: ${warnings.length}\n`)
process.exit(errors.length > 0 ? 1 : 0)
