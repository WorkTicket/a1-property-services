/**
 * 301 redirect map for WordPress → Next.js migration (a1pslandscape.com).
 *
 * Sources were verified against the live WordPress sitemap (Jul 2026).
 * Canonical money pages live at /services/{slug}. Legacy Cedar Falls landers,
 * programmatic /{city}/{service} doorways, thin city hubs, and overlapping
 * blog/learn URLs 301 in a single hop.
 *
 * @typedef {{ from: string, to: string, reason: string }} MigrationRedirect
 */

import {
  ALL_SERVICE_SLUGS,
  BLOG_REDIRECTS,
  CITY_SLUGS,
  LEARN_REDIRECTS,
  LEGACY_LANDER_REDIRECTS,
  REDIRECTED_CITY_HUB_SLUGS,
  SERVICE_AREA_PATH,
} from './seo-consolidation.mjs'

/** Every /{city}/{service} doorway 301s to the service canonical. */
const cityServiceRedirects = CITY_SLUGS.flatMap((city) =>
  ALL_SERVICE_SLUGS.map((serviceSlug) => ({
    from: `/${city}/${serviceSlug}`,
    to: `/services/${serviceSlug}`,
    reason: 'Programmatic city×service doorway consolidated to /services/{service}',
  })),
)

const cityHubRedirects = REDIRECTED_CITY_HUB_SLUGS.map((city) => ({
  from: `/${city}`,
  to: SERVICE_AREA_PATH,
  reason: 'Thin city hub consolidated to service-area page',
}))

const legacyLanderRedirects = Object.entries(LEGACY_LANDER_REDIRECTS).map(([from, to]) => ({
  from,
  to,
  reason: 'Legacy Cedar Falls SEO lander consolidated to canonical service page',
}))

const blogRedirects = Object.entries(BLOG_REDIRECTS).map(([slug, to]) => ({
  from: `/blog/${slug}`,
  to,
  reason: 'Thin or cannibalizing blog post consolidated to a live guide or service page',
}))

const learnRedirects = Object.entries(LEARN_REDIRECTS).map(([slug, to]) => ({
  from: `/learn/${slug}`,
  to,
  reason: 'Overlapping learn article consolidated to a live guide or service page',
}))

/** @type {MigrationRedirect[]} */
export const migrationRedirects = [
  {
    from: '/our-landscaping-company-cedar-falls',
    to: '/about',
    reason: 'WordPress About page slug',
  },
  {
    from: '/contact-landscaping-property-maintenance-cedar-falls',
    to: '/contact',
    reason: 'WordPress Contact page slug',
  },
  {
    from: '/professional-landscaping-services-cedar-falls',
    to: '/services',
    reason: 'Legacy services overview page',
  },
  {
    from: '/cedar-valley-landscaping-blog',
    to: '/blog',
    reason: 'WordPress blog index slug',
  },
  {
    from: '/cedar-falls-lawn-care-tips',
    to: '/blog/lawn-care-cedar-falls-iowa',
    reason: 'Closest match: lawn care tips article',
  },
  {
    from: '/cedar-falls-landscaping-design-tips',
    to: '/blog/front-yard-landscaping-ideas',
    reason: 'Closest match: landscape design article',
  },
  {
    from: '/cedar-valley-lawn-care-guide',
    to: '/blog/seasonal-lawn-care-tips-iowa',
    reason: 'Closest match: year-round lawn care guide',
  },
  {
    from: '/category/blog',
    to: '/blog',
    reason: 'WordPress blog category archive',
  },
  {
    from: '/feed',
    to: '/feed.xml',
    reason: 'WordPress RSS feed',
  },
  {
    from: '/comments/feed',
    to: '/feed.xml',
    reason: 'WordPress comments RSS feed',
  },
  {
    from: '/amp',
    to: '/',
    reason: 'WordPress AMP homepage variant',
  },
  {
    from: '/sitemap_index.xml',
    to: '/sitemap.xml',
    reason: 'WordPress Rank Math sitemap index',
  },
  {
    from: '/page-sitemap.xml',
    to: '/sitemap.xml',
    reason: 'WordPress page sitemap',
  },
  {
    from: '/post-sitemap.xml',
    to: '/sitemap.xml',
    reason: 'WordPress post sitemap',
  },
  {
    from: '/category-sitemap.xml',
    to: '/sitemap.xml',
    reason: 'WordPress category sitemap',
  },
  // Legacy WordPress flat service URLs (no /services/ prefix)
  {
    from: '/landscape-installation',
    to: '/services/landscape-installation',
    reason: 'WordPress service page slug',
  },
  {
    from: '/lawn-care',
    to: '/services/lawn-care',
    reason: 'WordPress service page slug',
  },
  {
    from: '/tree-service',
    to: '/services/tree-service',
    reason: 'WordPress service page slug',
  },
  {
    from: '/landscape-maintenance',
    to: '/services/landscape-maintenance',
    reason: 'WordPress service page slug',
  },
  {
    from: '/landscape-preservation',
    to: '/services/preservation-restoration',
    reason: 'WordPress preservation service slug',
  },
  {
    from: '/sod-installation',
    to: '/services/sod-installation',
    reason: 'WordPress service page slug',
  },
  {
    from: '/snow-removal',
    to: '/services/snow-removal',
    reason: 'WordPress service page slug',
  },
  {
    from: '/ponds-and-water-gardens',
    to: '/services/ponds-water-features',
    reason: 'WordPress ponds & water gardens slug',
  },
  {
    from: '/ponds',
    to: '/services/ponds-water-features',
    reason: 'WordPress short ponds slug',
  },
  {
    from: '/landscaping-property-maintenance-cedar-falls',
    to: '/services',
    reason: 'Legacy landscaping hub slug variant',
  },
  {
    from: '/gallery/backyard-lawn-mowing-cedar-falls',
    to: '/gallery/overgrown-front-yard-mowing-cedar-falls',
    reason: 'Mislabeled backyard mowing case study is a front yard',
  },
  ...legacyLanderRedirects,
  ...cityHubRedirects,
  ...cityServiceRedirects,
  ...blogRedirects,
  ...learnRedirects,
]

/**
 * Legacy URLs preserved on the new site (no redirect required).
 * @type {string[]}
 */
export const preservedLegacyPaths = [
  '/',
  '/gallery',
  '/services',
  '/services/retaining-walls',
  '/services/paver-patio',
  '/services/paver-driveway',
  '/services/ponds-water-features',
]

/** @param {string} path */
export function normalizeRedirectPath(path) {
  const trimmed = path.trim()
  if (!trimmed.startsWith('/')) {
    throw new Error(`Redirect path must start with /: ${path}`)
  }
  return trimmed.replace(/\/+$/, '') || '/'
}

/** @param {MigrationRedirect[]} redirects */
export function buildRedirectMap(redirects) {
  /** @type {Record<string, string>} */
  const map = {}
  for (const { from, to } of redirects) {
    const source = normalizeRedirectPath(from)
    const destination = normalizeRedirectPath(to)
    if (source === destination) {
      throw new Error(`Redirect source and destination are identical: ${source}`)
    }
    if (map[source]) {
      throw new Error(`Duplicate redirect source: ${source}`)
    }
    map[source] = destination
  }
  return map
}

/** @param {MigrationRedirect[]} redirects */
export function detectRedirectChains(redirects) {
  const map = buildRedirectMap(redirects)
  /** @type {string[][]} */
  const chains = []

  for (const source of Object.keys(map)) {
    /** @type {string[]} */
    const chain = [source]
    let target = map[source]
    let hops = 0
    while (map[target] && hops < 10) {
      chain.push(target)
      target = map[target]
      hops++
    }
    if (chain.length > 1) {
      chain.push(target)
      chains.push(chain)
    }
  }

  return chains
}

/**
 * Strip a WordPress AMP path suffix (`/amp` or `/…/amp`) in one step.
 * @param {string} path
 */
export function stripAmpPath(path) {
  const normalized = normalizeRedirectPath(path)
  if (normalized === '/amp') return '/'
  if (normalized.endsWith('/amp')) {
    return normalized.slice(0, -'/amp'.length) || '/'
  }
  return normalized
}

/**
 * Final 301 destination for a request path (AMP suffix + migration map, no chains).
 * Trailing slashes are ignored. Returns the canonical path even when no redirect is needed.
 * @param {string} path
 */
export function resolveRedirectDestination(path) {
  let current = stripAmpPath(path)
  let hops = 0
  while (hops < 5) {
    const stripped = stripAmpPath(current)
    if (stripped !== current) {
      current = stripped
      hops++
      continue
    }
    break
  }

  const map = buildRedirectMap(migrationRedirects)
  hops = 0
  while (map[current] && hops < 10) {
    current = stripAmpPath(map[current])
    hops++
  }
  return current
}
