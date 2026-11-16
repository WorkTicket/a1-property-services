/**
 * Phase 4 — honest city×service page content composition.
 *
 * Shared service substance comes from lib/services.ts.
 * Location language is factual (market tier + verified projects) — never
 * city-name substitution pretending to be unique local essays.
 */
import { cities, getCityServicePageCopy, type City } from '@/lib/cities'
import { allServices, getLegacyLandingPageHref, type Service } from '@/lib/services'
import {
  getCityMarket,
  getCityServiceContentProvenance,
  projectsForCity,
  SHARED_COMPANY_FACTS,
  type ContentProvenance,
  type CityMarketRecord,
} from '@/lib/location-service-registry'
import type { ProjectCaseStudy } from '@/lib/project-case-studies'

export type CityServiceEvidenceItem = {
  slug: string
  title: string
  href: string
  h1: string
}

export type CityServicePageContent = {
  city: City
  service: Service
  market: CityMarketRecord
  provenance: ContentProvenance
  introHeading: string
  introParagraphs: string[]
  /** Authored pages may link to the company service hub. */
  relatedServiceLink: { href: string; label: string } | null
  /**
   * Company-true “why us” — does NOT claim years serving this specific city
   * unless authored local copy already states verified facts.
   */
  companyPromise: { heading: string; paragraphs: string[] }
  serviceArea: { heading: string; paragraphs: string[] }
  evidence: { heading: string; items: CityServiceEvidenceItem[]; gapNote: string | null }
  /**
   * Phrase for ServiceDetailSections — avoid stuffing unverified city names
   * into every “problems we solve” lead.
   */
  detailLocationPhrase: string
  /** Prefer service FAQs; city-hub FAQs stay on the city hub. */
  faqMode: 'authored_and_service' | 'service_only'
  contentGapCodes: string[]
}

export function projectsForCityService(citySlug: string, serviceSlug: string): ProjectCaseStudy[] {
  return projectsForCity(citySlug).filter((study) => study.serviceSlug === serviceSlug)
}

export function buildCityServicePageContent(city: City, service: Service): CityServicePageContent {
  const market = getCityMarket(city.slug)
  if (!market) {
    throw new Error(`Missing CITY_MARKET_REGISTRY entry for ${city.slug}`)
  }
  const provenance = getCityServiceContentProvenance(city.slug, service.slug)
  const authored = getCityServicePageCopy(city.slug, service.slug)
  const projects = projectsForCityService(city.slug, service.slug)
  const gapCodes: string[] = []

  if (!authored) gapCodes.push('missing_authored_city_service_copy')
  if (projects.length === 0) gapCodes.push('missing_verified_local_projects')
  if (!market.hasVerifiedLocalProjects) gapCodes.push('city_marked_without_verified_projects')
  if (market.verificationStatus === 'investigate') gapCodes.push('exploratory_market')

  const introHeading = authored?.heading ?? `About ${service.name}`
  const introParagraphs: string[] = authored
    ? [...authored.paragraphs]
    : [service.longDesc, buildHonestAvailabilityParagraph(city, service, market)]

  const relatedServiceLink =
    authored?.relatedHref && authored.relatedLabel
      ? { href: authored.relatedHref, label: authored.relatedLabel }
      : provenance === 'templated_interpolation'
        ? {
            href: `/services/${service.slug}`,
            label: `${service.name} overview`,
          }
        : null

  const companyPromise = {
    heading: 'What you can expect from A1',
    paragraphs: [
      `A1 Property Services is a licensed Iowa contractor based in ${SHARED_COMPANY_FACTS.hqCity}. We build and maintain outdoor work for Iowa freeze-thaw — not catalog pictures that ignore clay, drainage, and winter.`,
      `Request a free on-site estimate for your ${service.name.toLowerCase()} project. We confirm schedule and fit for your address before we commit to a start date.`,
    ],
  }

  const serviceArea = {
    heading: `Serving ${city.name}`,
    paragraphs: buildServiceAreaParagraphs(city, service, market),
  }

  const evidenceItems: CityServiceEvidenceItem[] = projects.slice(0, 4).map((study) => ({
    slug: study.slug,
    title: study.title,
    h1: study.h1,
    href: `/gallery/${study.slug}`,
  }))

  const evidence = {
    heading:
      evidenceItems.length > 0
        ? `Verified ${service.name.toLowerCase()} projects in ${city.name}`
        : `Project evidence for ${city.name}`,
    items: evidenceItems,
    gapNote:
      evidenceItems.length === 0
        ? `We do not list fabricated ${city.name} project stories here. When A1 provides verified photos or case notes for ${service.name.toLowerCase()} in ${city.name}, they can be added to the gallery and linked from this page.`
        : null,
  }

  // Only name the city in problem/solution leads when we have local authored copy or verified projects.
  const detailLocationPhrase =
    authored || evidenceItems.length > 0
      ? city.name
      : market.verificationStatus === 'confirmed'
        ? `${city.name} and nearby Iowa towns we serve from Cedar Falls`
        : 'homeowners in our Iowa service area'

  return {
    city,
    service,
    market,
    provenance,
    introHeading,
    introParagraphs,
    relatedServiceLink,
    companyPromise,
    serviceArea,
    evidence,
    detailLocationPhrase,
    faqMode: authored ? 'authored_and_service' : 'service_only',
    contentGapCodes: gapCodes,
  }
}

function buildHonestAvailabilityParagraph(
  city: City,
  service: Service,
  market: CityMarketRecord,
): string {
  if (market.verificationStatus === 'investigate') {
    return `${city.name} (${city.county} County) is outside our primary ${SHARED_COMPANY_FACTS.primaryServiceAreaLabel} focus. We still review ${service.name.toLowerCase()} requests case by case from our ${SHARED_COMPANY_FACTS.hqCity} shop — ask for an estimate and we will tell you honestly if the job and travel fit.`
  }
  if (market.verificationStatus === 'served') {
    return `We provide ${service.name.toLowerCase()} in ${city.name} and ${city.county} County from our ${SHARED_COMPANY_FACTS.hqCity} base. Confirm availability for your street address when you request an estimate.`
  }
  return `${service.name} is available for homes and businesses in ${city.name}, ${city.county} County. Tell us about the site — drainage, access, and timeline — and we will price the work that actually fits the lot.`
}

function buildServiceAreaParagraphs(
  city: City,
  service: Service,
  market: CityMarketRecord,
): string[] {
  const paragraphs = [
    `This page covers ${service.name.toLowerCase()} for ${city.name}, Iowa (${city.county} County). Population context for the town: ${city.population}.`,
  ]

  if (market.verificationStatus === 'investigate') {
    paragraphs.push(
      `We do not invent neighborhood lists or multi-year local history for ${city.name}. If you need work here, contact us and we will confirm whether we can schedule it from Cedar Falls.`,
    )
  } else if (market.hasVerifiedLocalProjects) {
    paragraphs.push(
      `When we have verified project case studies in ${city.name}, they are linked below. Company headquarters remain in ${SHARED_COMPANY_FACTS.hqCity}.`,
    )
  } else {
    paragraphs.push(
      `We serve ${city.name} from ${SHARED_COMPANY_FACTS.hqCity}. Local project photos for this exact city×service pair are listed only when verified — we will not fabricate them for SEO.`,
    )
  }

  paragraphs.push(
    'Contact us to check availability for your specific location. We typically respond within one business day.',
  )
  return paragraphs
}

/** Gap inventory for docs / audits (no fabricated fillers). */
export function listCityServiceContentGaps(): {
  path: string
  city: string
  service: string
  provenance: ContentProvenance
  marketTier: string
  gaps: string[]
}[] {
  const rows: {
    path: string
    city: string
    service: string
    provenance: ContentProvenance
    marketTier: string
    gaps: string[]
  }[] = []
  for (const city of cities) {
    for (const service of allServices) {
      if (getLegacyLandingPageHref(service.slug)) continue
      const content = buildCityServicePageContent(city, service)
      if (content.contentGapCodes.length === 0) continue
      rows.push({
        path: `/${city.slug}/${service.slug}`,
        city: city.name,
        service: service.name,
        provenance: content.provenance,
        marketTier: content.market.marketTier,
        gaps: content.contentGapCodes,
      })
    }
  }
  return rows
}
