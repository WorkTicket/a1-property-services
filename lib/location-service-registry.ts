/**
 * Location/service architecture registry (Phase 2).
 *
 * Extends existing cities/services models with market verification, content
 * provenance, route identity helpers, and architecture validation — without
 * replacing lib/cities.ts or lib/services.ts wholesale.
 */
import { cities, getCityBySlug, getCityServicePageCopy, type City } from '@/lib/cities'
import {
  allServices,
  getLegacyLandingPageHref,
  getServiceBySlug,
  legacyLandingPageHrefs,
  RANKING_LANDING_PATHS,
  type Service,
} from '@/lib/services'
import { projectCaseStudies, type ProjectCaseStudy } from '@/lib/project-case-studies'
import { primaryAreaServedSchema, SERVICE_AREA_LABEL } from '@/lib/service-area'
import { SEO_RECOVERY_KEEP_CITY_SERVICE_SET } from '@/lib/seo-recovery-data.mjs'

/** How strongly we treat a city as a confirmed local market (not invented evidence). */
export type CityMarketTier = 'primary' | 'secondary' | 'exploratory'

/**
 * confirmed — city is an intentional local landing market with authored hub copy.
 * served — we serve the area from HQ; hub exists; local project evidence may be thin.
 * investigate — out-of-county / demand unclear (Phase 1 INVESTIGATE); do not present as core market.
 */
export type CityVerificationStatus = 'confirmed' | 'served' | 'investigate'

export type ContentProvenance = 'shared_company' | 'authored_local' | 'templated_interpolation'

export type LocationServicePageIdentity = {
  path: string
  pageKind:
    | 'city_hub'
    | 'city_service'
    | 'service'
    | 'ranking_landing'
    | 'other'
  citySlug: string | null
  cityName: string | null
  serviceSlug: string | null
  serviceName: string | null
  /** True when hardscape (or other) href consolidates to a CF ranking landing. */
  usesRankingConsolidation: boolean
  contentProvenance: ContentProvenance
}

export type CityMarketRecord = {
  slug: string
  marketTier: CityMarketTier
  verificationStatus: CityVerificationStatus
  /** County must match the City.county field; validated. */
  county: string
  /** When false, city×service pages must not claim verified local project evidence. */
  hasVerifiedLocalProjects: boolean
}

/**
 * Single overlay SoT for market verification. Keys must match cities[].slug.
 * Does not delete URLs — only classifies them for generation/validation/copy policy.
 */
export const CITY_MARKET_REGISTRY: Record<string, CityMarketRecord> = {
  'cedar-falls': {
    slug: 'cedar-falls',
    marketTier: 'primary',
    verificationStatus: 'confirmed',
    county: 'Black Hawk',
    hasVerifiedLocalProjects: true,
  },
  waterloo: {
    slug: 'waterloo',
    marketTier: 'primary',
    verificationStatus: 'confirmed',
    county: 'Black Hawk',
    hasVerifiedLocalProjects: false,
  },
  hudson: {
    slug: 'hudson',
    marketTier: 'secondary',
    verificationStatus: 'served',
    county: 'Black Hawk',
    hasVerifiedLocalProjects: false,
  },
  evansdale: {
    slug: 'evansdale',
    marketTier: 'secondary',
    verificationStatus: 'served',
    county: 'Black Hawk',
    hasVerifiedLocalProjects: false,
  },
  'la-porte-city': {
    slug: 'la-porte-city',
    marketTier: 'secondary',
    verificationStatus: 'served',
    county: 'Black Hawk',
    hasVerifiedLocalProjects: false,
  },
  'elk-run-heights': {
    slug: 'elk-run-heights',
    marketTier: 'secondary',
    verificationStatus: 'served',
    county: 'Black Hawk',
    hasVerifiedLocalProjects: false,
  },
  dunkerton: {
    slug: 'dunkerton',
    marketTier: 'secondary',
    verificationStatus: 'served',
    county: 'Black Hawk',
    hasVerifiedLocalProjects: false,
  },
  waverly: {
    slug: 'waverly',
    marketTier: 'exploratory',
    verificationStatus: 'investigate',
    county: 'Bremer',
    hasVerifiedLocalProjects: false,
  },
  denver: {
    slug: 'denver',
    marketTier: 'exploratory',
    verificationStatus: 'investigate',
    county: 'Bremer',
    hasVerifiedLocalProjects: false,
  },
  jesup: {
    slug: 'jesup',
    marketTier: 'exploratory',
    verificationStatus: 'investigate',
    county: 'Buchanan',
    hasVerifiedLocalProjects: false,
  },
  parkersburg: {
    slug: 'parkersburg',
    marketTier: 'exploratory',
    verificationStatus: 'investigate',
    county: 'Butler',
    hasVerifiedLocalProjects: false,
  },
  dike: {
    slug: 'dike',
    marketTier: 'exploratory',
    verificationStatus: 'investigate',
    county: 'Grundy',
    hasVerifiedLocalProjects: false,
  },
}

/** Services offered company-wide (all current allServices). Override per city only when restricting. */
export type ServiceAvailability =
  | 'available'
  | 'ranking_consolidated'
  | 'exploratory_consolidated'
  | 'unavailable'

export function getCityMarket(slug: string): CityMarketRecord | undefined {
  return CITY_MARKET_REGISTRY[slug]
}

export function requireCity(slug: string): City {
  const city = getCityBySlug(slug)
  if (!city) throw new Error(`Unknown city slug: ${slug}`)
  return city
}

export function requireService(slug: string): Service {
  const service = getServiceBySlug(slug)
  if (!service) throw new Error(`Unknown service slug: ${slug}`)
  return service
}

/** Dynamic city×service routes skip ranking-consolidated hardscape slugs (legacy landings own those URLs). */
export function isDynamicCityServiceRoute(serviceSlug: string): boolean {
  return !getLegacyLandingPageHref(serviceSlug)
}

/** True when /{city}/{service} is still generated (not ranking or exploratory consolidated). */
export function isLiveCityServiceRoute(citySlug: string, serviceSlug: string): boolean {
  return getServiceAvailability(citySlug, serviceSlug) === 'available'
}

export function getServiceAvailability(citySlug: string, serviceSlug: string): ServiceAvailability {
  if (!getCityBySlug(citySlug)) return 'unavailable'
  if (!getServiceBySlug(serviceSlug)) return 'unavailable'
  if (getLegacyLandingPageHref(serviceSlug)) return 'ranking_consolidated'
  if (getCityMarket(citySlug)?.marketTier === 'exploratory') return 'exploratory_consolidated'
  // SEO recovery (Dec 2026): only the url-actions.csv keep list stays live.
  const path = `/${citySlug}/${serviceSlug}`
  if (!SEO_RECOVERY_KEEP_CITY_SERVICE_SET.has(path)) {
    return 'exploratory_consolidated'
  }
  return 'available'
}

export function getCityServiceContentProvenance(
  citySlug: string,
  serviceSlug: string,
): ContentProvenance {
  if (getCityServicePageCopy(citySlug, serviceSlug)) return 'authored_local'
  return 'templated_interpolation'
}

/**
 * Company-level trust facts (shared). Safe on any page when framed as company HQ facts —
 * not as proof the page's city is Black Hawk County.
 */
export const SHARED_COMPANY_FACTS = {
  hqCity: 'Cedar Falls',
  hqState: 'Iowa',
  licensedIowa: true,
  primaryServiceAreaLabel: SERVICE_AREA_LABEL,
} as const

export type CityTrustPoint = {
  title: string
  /** Local-safe description for this city hub (no wrong-county primary claim). */
  desc: string
  kind: 'hq' | 'license' | 'reputation'
}

/**
 * City-aware trust points. Replaces hardcoded CF/BHC-only blurbs on every city hub.
 * HQ fact stays true; reputation line uses the page city + its county.
 */
export function getCityTrustPoints(city: City): CityTrustPoint[] {
  const market = getCityMarket(city.slug)
  const localFamiliarity =
    market?.verificationStatus === 'investigate'
      ? `Based in ${SHARED_COMPANY_FACTS.hqCity}, Iowa. We review ${city.name} (${city.county} County) jobs case by case from our shop.`
      : `Based in ${SHARED_COMPANY_FACTS.hqCity}, Iowa. We know ${city.name} and ${city.county} County soil, seasons, and what lasts here.`
  const reputation =
    market?.verificationStatus === 'investigate'
      ? `Built on quality work and reliable service across our Iowa service area, including requests from ${city.name}.`
      : `Built on quality work and reliable service for ${city.name} and ${city.county} County homeowners.`

  return [
    {
      title: 'Locally Owned & Operated',
      desc: localFamiliarity,
      kind: 'hq',
    },
    {
      title: 'Licensed & Insured',
      desc: 'Fully licensed Iowa contractor with liability insurance on every job.',
      kind: 'license',
    },
    {
      title: '5-Star Rated',
      desc: reputation,
      kind: 'reputation',
    },
  ]
}

/**
 * When a city hub links hardscape to a CF ranking landing, surface an honest location note
 * instead of implying a local hardscape URL exists. Does not change hrefs (approval required).
 */
export function getRankingConsolidationNote(city: City, serviceSlug: string): string | null {
  const ranking = getLegacyLandingPageHref(serviceSlug)
  if (!ranking) return null
  if (city.slug === 'cedar-falls') return null
  return `Detailed hardscape landing for this service lives on our Cedar Falls ranking page (${ranking}); we still serve ${city.name}.`
}

export function resolveProjectCitySlug(study: ProjectCaseStudy): string | null {
  if (study.citySlug) return study.citySlug
  // Fallback: slug token match (legacy rows before citySlug was required).
  const ordered = [...cities].sort((a, b) => b.slug.length - a.slug.length)
  for (const city of ordered) {
    if (study.slug.includes(city.slug)) return city.slug
  }
  return null
}

export function projectsForCity(citySlug: string): ProjectCaseStudy[] {
  return projectCaseStudies.filter((study) => resolveProjectCitySlug(study) === citySlug)
}

export function assertNoFabricatedLocalProjects(citySlug: string): void {
  const market = getCityMarket(citySlug)
  if (!market) throw new Error(`Missing market registry for ${citySlug}`)
  const local = projectsForCity(citySlug)
  if (!market.hasVerifiedLocalProjects && local.length > 0) {
    // Projects attributed to a city marked as having none — data error.
    throw new Error(
      `City ${citySlug} has hasVerifiedLocalProjects=false but ${local.length} projects resolve here`,
    )
  }
}

/** Build expected primary location strings for metadata/H1 checks. */
export function expectedLocationLabels(citySlug: string): { name: string; county: string } {
  const city = requireCity(citySlug)
  return { name: city.name, county: city.county }
}

/**
 * Canonical SEO fields for a city×service route. Always binds metadata to the route's city+service.
 * Never reuses `/services/{slug}` override copy (prevents exact meta duplicates).
 * Titles include county so they are not bare city-name substitutions.
 */
export function buildCityServiceSeoFields(
  citySlug: string,
  serviceSlug: string,
): {
  city: City
  service: Service
  path: string
  title: string
  description: string
  h1: string
  provenance: ContentProvenance
  availability: ServiceAvailability
} {
  const city = requireCity(citySlug)
  const service = requireService(serviceSlug)
  const availability = getServiceAvailability(citySlug, serviceSlug)
  if (availability === 'unavailable') {
    throw new Error(`Service "${serviceSlug}" is unavailable in "${citySlug}"`)
  }
  if (availability === 'ranking_consolidated') {
    throw new Error(
      `Service "${serviceSlug}" consolidates to a ranking landing — no dynamic city×service metadata for ${citySlug}`,
    )
  }
  const authored = getCityServicePageCopy(citySlug, serviceSlug)
  const market = getCityMarket(citySlug)
  const title =
    authored?.title ?? `${service.name} in ${city.name}, ${city.county} County, IA`
  const lead = `${service.name} in ${city.name}, ${city.county} County, IA.`
  const suffix =
    market?.verificationStatus === 'investigate'
      ? ' Served from Cedar Falls. Call (319) 464-1889.'
      : ' Call (319) 464-1889.'
  const budget = Math.max(24, 160 - lead.length - suffix.length - 1)
  const shortClip =
    service.shortDesc.length > budget
      ? `${service.shortDesc.slice(0, budget - 3).trimEnd()}...`
      : service.shortDesc
  let description = authored?.description ?? `${lead} ${shortClip}${suffix}`
  if (!authored && description.length > 160) {
    description = `${description.slice(0, 157).trimEnd()}...`
  }

  return {
    city,
    service,
    path: `/${city.slug}/${service.slug}`,
    title,
    description,
    h1: authored?.heading ?? `${service.name} in ${city.name}`,
    provenance: getCityServiceContentProvenance(citySlug, serviceSlug),
    availability,
  }
}

/**
 * SEO fields for `/services/{slug}` hub pages — framed for the primary service area,
 * intentionally distinct from any `/{city}/{slug}` city×service metadata.
 */
export function buildServicePageSeoFields(serviceSlug: string): {
  service: Service
  path: string
  title: string
  description: string
  h1: string
} {
  const service = requireService(serviceSlug)
  if (getLegacyLandingPageHref(serviceSlug)) {
    throw new Error(`Service "${serviceSlug}" uses a ranking landing — no /services/{slug} SEO fields`)
  }
  return {
    service,
    path: `/services/${service.slug}`,
    title: `${service.name} | Cedar Falls & Waterloo, IA`,
    description: `${service.name} for Cedar Falls, Waterloo, and Black Hawk County. ${service.shortDesc} Free estimate: (319) 464-1889.`,
    h1: `${service.name} in Cedar Falls`,
  }
}

export function identifyPath(path: string): LocationServicePageIdentity {
  const normalized = path === '' ? '/' : path.startsWith('/') ? path : `/${path}`
  const parts = normalized.split('/').filter(Boolean)

  if ((RANKING_LANDING_PATHS as readonly string[]).includes(normalized)) {
    const serviceSlug =
      Object.entries(legacyLandingPageHrefs).find(([, href]) => href === normalized)?.[0] ??
      (normalized === '/landscaping-services-in-cedar-falls' ? 'landscaping-hub' : null)
    return {
      path: normalized,
      pageKind: 'ranking_landing',
      citySlug: 'cedar-falls',
      cityName: 'Cedar Falls',
      serviceSlug,
      serviceName: serviceSlug ? getServiceBySlug(serviceSlug)?.name ?? serviceSlug : null,
      usesRankingConsolidation: true,
      contentProvenance: 'authored_local',
    }
  }

  if (parts[0] === 'services' && parts.length === 2) {
    const service = getServiceBySlug(parts[1])
    return {
      path: normalized,
      pageKind: 'service',
      citySlug: 'cedar-falls',
      cityName: 'Cedar Falls',
      serviceSlug: parts[1],
      serviceName: service?.name ?? null,
      usesRankingConsolidation: false,
      contentProvenance: 'templated_interpolation',
    }
  }

  if (parts.length === 1 && getCityBySlug(parts[0])) {
    const city = requireCity(parts[0])
    return {
      path: normalized,
      pageKind: 'city_hub',
      citySlug: city.slug,
      cityName: city.name,
      serviceSlug: null,
      serviceName: null,
      usesRankingConsolidation: false,
      contentProvenance: 'authored_local',
    }
  }

  if (parts.length === 2 && getCityBySlug(parts[0]) && getServiceBySlug(parts[1])) {
    const city = requireCity(parts[0])
    const service = requireService(parts[1])
    const consolidated = !!getLegacyLandingPageHref(service.slug)
    return {
      path: normalized,
      pageKind: 'city_service',
      citySlug: city.slug,
      cityName: city.name,
      serviceSlug: service.slug,
      serviceName: service.name,
      usesRankingConsolidation: consolidated,
      contentProvenance: getCityServiceContentProvenance(city.slug, service.slug),
    }
  }

  return {
    path: normalized,
    pageKind: 'other',
    citySlug: null,
    cityName: null,
    serviceSlug: null,
    serviceName: null,
    usesRankingConsolidation: false,
    contentProvenance: 'shared_company',
  }
}

export type ArchitectureIssue = {
  severity: 'error' | 'warning'
  code: string
  message: string
  path?: string
}

/**
 * Build-time / CI validation of location/service architecture.
 * Errors fail the gate; warnings are advisory (e.g. exploratory markets still live).
 */
export function validateLocationServiceArchitecture(): ArchitectureIssue[] {
  const issues: ArchitectureIssue[] = []

  // 1) Every city has a market registry row and county match
  for (const city of cities) {
    const market = CITY_MARKET_REGISTRY[city.slug]
    if (!market) {
      issues.push({
        severity: 'error',
        code: 'missing_market_registry',
        message: `City "${city.slug}" missing from CITY_MARKET_REGISTRY`,
        path: `/${city.slug}`,
      })
      continue
    }
    if (market.county !== city.county) {
      issues.push({
        severity: 'error',
        code: 'county_mismatch',
        message: `Registry county "${market.county}" != City.county "${city.county}" for ${city.slug}`,
        path: `/${city.slug}`,
      })
    }
    if (market.verificationStatus === 'investigate') {
      issues.push({
        severity: 'warning',
        code: 'exploratory_market',
        message: `City "${city.slug}" is marked investigate/exploratory — do not present as confirmed core market in shared trust copy`,
        path: `/${city.slug}`,
      })
    }
  }

  // 2) Registry has no orphan slugs
  for (const slug of Object.keys(CITY_MARKET_REGISTRY)) {
    if (!getCityBySlug(slug)) {
      issues.push({
        severity: 'error',
        code: 'orphan_market_registry',
        message: `CITY_MARKET_REGISTRY has "${slug}" but cities[] does not`,
      })
    }
  }

  // 3) Service slugs unique; legacy map targets known services
  const serviceSlugs = new Set<string>()
  for (const service of allServices) {
    if (serviceSlugs.has(service.slug)) {
      issues.push({
        severity: 'error',
        code: 'duplicate_service_slug',
        message: `Duplicate service slug "${service.slug}"`,
      })
    }
    serviceSlugs.add(service.slug)
  }
  for (const [slug, href] of Object.entries(legacyLandingPageHrefs)) {
    if (!href) continue
    if (!serviceSlugs.has(slug)) {
      issues.push({
        severity: 'error',
        code: 'legacy_unknown_service',
        message: `legacyLandingPageHrefs key "${slug}" is not in allServices`,
      })
    }
    if (!(RANKING_LANDING_PATHS as readonly string[]).includes(href)) {
      issues.push({
        severity: 'warning',
        code: 'legacy_href_not_in_ranking_paths',
        message: `legacyLandingPageHrefs["${slug}"] → "${href}" not listed in RANKING_LANDING_PATHS`,
      })
    }
  }

  // 4) City×service copy keys resolve
  for (const city of cities) {
    for (const service of allServices) {
      const copy = getCityServicePageCopy(city.slug, service.slug)
      if (!copy) continue
      if (getLegacyLandingPageHref(service.slug)) {
        issues.push({
          severity: 'error',
          code: 'authored_copy_on_consolidated_service',
          message: `Authored copy for ${city.slug}/${service.slug} but service uses ranking consolidation (no dynamic route)`,
          path: `/${city.slug}/${service.slug}`,
        })
      }
      if (getCityMarket(city.slug)?.marketTier === 'exploratory') {
        issues.push({
          severity: 'error',
          code: 'authored_copy_on_exploratory_consolidated',
          message: `Authored copy for ${city.slug}/${service.slug} but exploratory city×service routes are consolidated to /services/${service.slug}`,
          path: `/${city.slug}/${service.slug}`,
        })
      }
      // Authored local copy must mention the city name in title or heading
      const blob = `${copy.title} ${copy.heading} ${copy.paragraphs.join(' ')}`
      if (!blob.includes(city.name)) {
        issues.push({
          severity: 'error',
          code: 'authored_copy_missing_city',
          message: `Authored city×service copy for ${city.slug}/${service.slug} does not mention "${city.name}"`,
          path: `/${city.slug}/${service.slug}`,
        })
      }
    }
  }

  // 5) Projects: resolvable city + service; no projects on cities that claim none
  for (const study of projectCaseStudies) {
    const citySlug = resolveProjectCitySlug(study)
    if (!citySlug) {
      issues.push({
        severity: 'error',
        code: 'project_missing_city',
        message: `Project "${study.slug}" has no citySlug and slug does not contain a known city`,
        path: `/gallery/${study.slug}`,
      })
      continue
    }
    if (!getCityBySlug(citySlug)) {
      issues.push({
        severity: 'error',
        code: 'project_unknown_city',
        message: `Project "${study.slug}" citySlug "${citySlug}" not in cities[]`,
        path: `/gallery/${study.slug}`,
      })
    }
    if (!getServiceBySlug(study.serviceSlug)) {
      issues.push({
        severity: 'error',
        code: 'project_unknown_service',
        message: `Project "${study.slug}" serviceSlug "${study.serviceSlug}" not in allServices`,
        path: `/gallery/${study.slug}`,
      })
    }
    const market = getCityMarket(citySlug)
    if (market && !market.hasVerifiedLocalProjects) {
      issues.push({
        severity: 'error',
        code: 'project_on_unverified_city',
        message: `Project "${study.slug}" resolves to ${citySlug} but hasVerifiedLocalProjects=false`,
        path: `/gallery/${study.slug}`,
      })
    }
  }

  // 6) Primary area schema cities must exist in registry as confirmed/served Black Hawk core
  for (const area of primaryAreaServedSchema) {
    if (area['@type'] === 'City') {
      const match = cities.find((c) => c.name === area.name)
      if (!match) {
        issues.push({
          severity: 'error',
          code: 'schema_city_missing',
          message: `primaryAreaServedSchema city "${area.name}" not in cities[]`,
        })
      }
    }
  }

  // 7) Dynamic route matrix integrity: live routes must be available; consolidated tiers are expected
  for (const city of cities) {
    for (const service of allServices) {
      const availability = getServiceAvailability(city.slug, service.slug)
      if (availability === 'unavailable') {
        issues.push({
          severity: 'error',
          code: 'unexpected_unavailable',
          message: `${city.slug}/${service.slug} marked unavailable`,
          path: `/${city.slug}/${service.slug}`,
        })
      }
    }
  }

  // 8) Phase 3 — metadata distinctness: /services/{slug} vs /{city}/{slug} must not share title/description
  for (const service of allServices) {
    if (getLegacyLandingPageHref(service.slug)) continue
    let serviceFields: ReturnType<typeof buildServicePageSeoFields>
    try {
      serviceFields = buildServicePageSeoFields(service.slug)
    } catch {
      continue
    }
    for (const city of cities) {
      if (!isLiveCityServiceRoute(city.slug, service.slug)) continue
      const cityFields = buildCityServiceSeoFields(city.slug, service.slug)
      if (cityFields.description === serviceFields.description) {
        issues.push({
          severity: 'error',
          code: 'duplicate_meta_description',
          message: `Identical meta description for /services/${service.slug} and /${city.slug}/${service.slug}`,
          path: `/${city.slug}/${service.slug}`,
        })
      }
      if (cityFields.title === serviceFields.title) {
        issues.push({
          severity: 'error',
          code: 'duplicate_meta_title',
          message: `Identical meta title for /services/${service.slug} and /${city.slug}/${service.slug}`,
          path: `/${city.slug}/${service.slug}`,
        })
      }
      if (!cityFields.title.includes(city.name)) {
        issues.push({
          severity: 'error',
          code: 'title_missing_city',
          message: `City×service title missing "${city.name}"`,
          path: `/${city.slug}/${service.slug}`,
        })
      }
      if (!cityFields.description.includes(city.name)) {
        issues.push({
          severity: 'error',
          code: 'description_missing_city',
          message: `City×service description missing "${city.name}"`,
          path: `/${city.slug}/${service.slug}`,
        })
      }
      if (!cityFields.h1.includes(city.name)) {
        issues.push({
          severity: 'error',
          code: 'h1_missing_city',
          message: `City×service H1 missing "${city.name}"`,
          path: `/${city.slug}/${service.slug}`,
        })
      }
    }
  }

  return issues
}

export function formatArchitectureIssues(issues: ArchitectureIssue[]): string {
  if (issues.length === 0) return 'Location/service architecture validation passed.'
  return issues
    .map((i) => `${i.severity === 'error' ? 'ERROR' : 'WARN'} [${i.code}] ${i.message}${i.path ? ` (${i.path})` : ''}`)
    .join('\n')
}
