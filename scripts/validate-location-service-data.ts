/**
 * Phase 2–4 — source-of-truth validation for location/service architecture + content honesty.
 * Run: npx tsx scripts/validate-location-service-data.ts
 * (npm run validate:location-data)
 */
import {
  formatArchitectureIssues,
  validateLocationServiceArchitecture,
  type ArchitectureIssue,
} from '../lib/location-service-registry'
import { cities } from '../lib/cities'
import { allServices, getLegacyLandingPageHref } from '../lib/services'
import { buildCityServicePageContent } from '../lib/city-service-content'
import { isLiveCityServiceRoute } from '../lib/location-service-registry'

function validateCityServiceContentHonesty(): ArchitectureIssue[] {
  const issues: ArchitectureIssue[] = []
  const bannedFragments = [
    // Claim patterns only — denial copy must not use these phrases either.
    /been doing .+ in .+, Iowa since/i,
    /serving .+ for over (a decade|\d+)/i,
    /neighborhoods in between/i,
    /we have been doing .+ in .+, Iowa since/i,
  ]

  for (const city of cities) {
    for (const service of allServices) {
      if (!isLiveCityServiceRoute(city.slug, service.slug)) continue
      const content = buildCityServicePageContent(city, service)
      const blob = [
        ...content.introParagraphs,
        ...content.companyPromise.paragraphs,
        ...content.serviceArea.paragraphs,
        content.evidence.gapNote ?? '',
        content.detailLocationPhrase,
      ].join('\n')

      for (const pattern of bannedFragments) {
        if (pattern.test(blob)) {
          issues.push({
            severity: 'error',
            code: 'fabricated_local_claim_pattern',
            message: `City×service content matches banned pattern ${pattern} for ${city.slug}/${service.slug}`,
            path: `/${city.slug}/${service.slug}`,
          })
        }
      }

      // Templated pages must not invent project evidence lists.
      if (content.evidence.items.length > 0 && content.provenance === 'templated_interpolation') {
        // Items are OK only when projectsForCityService returned verified studies.
        // Presence is fine; fabricating titles without hrefs would be the failure mode.
        for (const item of content.evidence.items) {
          if (!item.href.startsWith('/gallery/')) {
            issues.push({
              severity: 'error',
              code: 'evidence_not_gallery_linked',
              message: `Evidence item "${item.slug}" is not gallery-linked`,
              path: `/${city.slug}/${service.slug}`,
            })
          }
        }
      }

      // Exploratory markets must keep case-by-case language in availability copy.
      if (
        content.market.verificationStatus === 'investigate' &&
        !blob.toLowerCase().includes('case by case')
      ) {
        issues.push({
          severity: 'warning',
          code: 'exploratory_missing_case_by_case',
          message: `Exploratory market ${city.slug}/${service.slug} should include case-by-case availability language`,
          path: `/${city.slug}/${service.slug}`,
        })
      }

      // Company promise must not claim years-in-this-city (HQ fact is fine).
      const promiseBlob = content.companyPromise.paragraphs.join(' ')
      if (new RegExp(`in ${city.name}.+since`, 'i').test(promiseBlob)) {
        issues.push({
          severity: 'error',
          code: 'company_promise_city_years',
          message: `Company promise claims years doing work in ${city.name}`,
          path: `/${city.slug}/${service.slug}`,
        })
      }

      // Unsupported / investigate markets must not be framed as confirmed core coverage.
      if (content.market.verificationStatus === 'investigate') {
        const confirmedPatterns = [
          /primary service area/i,
          /core service area/i,
          /we proudly serve all of .+, Iowa/i,
          /guaranteed service in .+, Iowa/i,
        ]
        for (const pattern of confirmedPatterns) {
          if (pattern.test(blob)) {
            issues.push({
              severity: 'error',
              code: 'investigate_presented_as_confirmed',
              message: `Investigative market ${city.slug}/${service.slug} matches confirmed-area pattern ${pattern}`,
              path: `/${city.slug}/${service.slug}`,
            })
          }
        }
      }
    }
  }

  return issues
}

const architectureIssues = validateLocationServiceArchitecture()
const contentIssues = validateCityServiceContentHonesty()
const issues = [...architectureIssues, ...contentIssues]
const errors = issues.filter((i) => i.severity === 'error')
const warnings = issues.filter((i) => i.severity === 'warning')

console.log('\n=== Location / service architecture + content honesty validation ===\n')
if (issues.length === 0) {
  console.log('  ✓ No issues\n')
  process.exit(0)
}

for (const issue of issues) {
  const tag = issue.severity === 'error' ? '✗' : '⚠'
  console.log(`  ${tag} [${issue.code}] ${issue.message}${issue.path ? ` (${issue.path})` : ''}`)
}

console.log('\n--- Summary ---')
console.log(`  Errors:   ${errors.length}`)
console.log(`  Warnings: ${warnings.length}`)
console.log('')

if (errors.length > 0) {
  console.error(formatArchitectureIssues(errors))
  process.exit(1)
}

process.exit(0)
