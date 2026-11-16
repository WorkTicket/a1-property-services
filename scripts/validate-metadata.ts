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
} from '../lib/location-service-registry'
import { serviceSeoOverrides, siteConfig } from '../lib/metadata'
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

console.log('\n=== Metadata validation (source) ===\n')
const errors = issues.filter((i) => i.severity === 'error')
const warnings = issues.filter((i) => i.severity === 'warning')
for (const issue of issues) {
  console.log(`  ${issue.severity === 'error' ? '✗' : '⚠'} ${issue.message}`)
}
if (issues.length === 0) console.log('  ✓ No issues')
console.log(`\n--- Summary ---\n  Errors: ${errors.length}\n  Warnings: ${warnings.length}\n`)
process.exit(errors.length > 0 ? 1 : 0)
