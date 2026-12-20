/**
 * SEO / Google Search policy consolidation map (P0–P2).
 * Single source of truth for live hubs, pruned doorways, and content redirects.
 *
 * Keep TypeScript re-exports in lib/seo-consolidation.ts in sync via this module.
 */

/** @type {readonly string[]} */
export const LIVE_CITY_HUB_SLUGS = ['cedar-falls', 'waterloo', 'hudson', 'evansdale']

/** @type {ReadonlySet<string>} */
export const LIVE_CITY_HUB_SET = new Set(LIVE_CITY_HUB_SLUGS)

/** Thin / templated city hubs 301 to the service-area page. */
export const REDIRECTED_CITY_HUB_SLUGS = [
  'waverly',
  'denver',
  'jesup',
  'parkersburg',
  'la-porte-city',
  'dike',
  'elk-run-heights',
  'dunkerton',
]

export const SERVICE_AREA_PATH = '/service-area'

/** All programmatic /{city}/{service} routes are consolidated. */
export const CITY_SLUGS = [
  'cedar-falls',
  'waterloo',
  'hudson',
  'evansdale',
  'waverly',
  'denver',
  'jesup',
  'parkersburg',
  'la-porte-city',
  'dike',
  'elk-run-heights',
  'dunkerton',
]

export const ALL_SERVICE_SLUGS = [
  'landscape-design',
  'landscape-installation',
  'residential-landscaping',
  'landscape-maintenance',
  'preservation-restoration',
  'mulching',
  'lawn-care',
  'sod-installation',
  'hydroseeding',
  'tree-service',
  'tree-planting',
  'shrub-installation',
  'outdoor-living',
  'rock-landscaping',
  'drainage',
  'grading',
  'excavation',
  'commercial-landscaping',
  'snow-removal',
  'retaining-walls',
  'paver-patio',
  'paver-driveway',
  'ponds-water-features',
]

/** Legacy Cedar Falls SEO landers → canonical /services/* (or /services for the hub). */
export const LEGACY_LANDER_REDIRECTS = {
  '/retaining-wall-in-cedar-falls': '/services/retaining-walls',
  '/paver-patio-installation': '/services/paver-patio',
  '/paver-driveway-cedar-falls': '/services/paver-driveway',
  '/cedar-falls-water-features': '/services/ponds-water-features',
  '/landscaping-services-in-cedar-falls': '/services',
}

/** High-signal blog guides that stay live. */
export const KEEP_BLOG_SLUGS = [
  'evergreen-trees-iowa-screening',
  'french-drain-cost-iowa',
  'best-plants-for-iowa-landscapes',
  'flowering-shrubs-iowa',
  'cedar-falls-outdoor-spaces',
  'front-yard-landscaping-ideas',
  'hydroseeding-vs-sod-cedar-falls',
  'iowa-landscaping-companies-comparison',
  'iowa-soil-types-landscaping',
  'landscaping-costs-cedar-falls',
  'lawn-care-cedar-falls-iowa',
  'lawn-repair-spring-iowa',
  'mulch-types-comparison-iowa',
  'perennial-flowers-iowa-gardens',
  'snow-removal-contracts-cedar-falls',
  'tree-diseases-iowa-identification',
  'tree-planting-guide-cedar-falls',
  'tree-removal-cedar-falls',
  'yard-grading-guide-iowa',
  'patio-cost-guide-cedar-falls',
  'paver-driveway-cost-cedar-falls',
  'yard-drainage-cost-cedar-falls',
  'spring-retaining-wall-planning-cedar-falls',
  'spring-paver-patio-driveway-planning-cedar-falls',
  'waterloo-landscaping-services',
  'water-feature-maintenance-iowa',
  'retaining-wall-permit-guide-cedar-falls',
  'seasonal-lawn-care-tips-iowa',
  'winter-landscaping-tips-iowa',
  'tree-stump-removal-cost',
  'paver-patio-vs-concrete-iowa',
  'lawn-disease-identification-iowa',
  'lawn-fertilization-schedule-iowa',
  'rain-garden-installation-iowa',
  'iowa-native-plants-landscaping',
  'shade-garden-plants-iowa',
]

/** @type {ReadonlySet<string>} */
export const KEEP_BLOG_SET = new Set(KEEP_BLOG_SLUGS)

/**
 * Thin / cannibalizing blog posts → closest live guide or service page.
 * Destinations must themselves stay live (no chains).
 * @type {Record<string, string>}
 */
export const BLOG_REDIRECTS = {
  'retaining-wall-cost-cedar-falls': '/services/retaining-walls',
  'retaining-wall-benefits-cedar-falls': '/services/retaining-walls',
  'paver-patio-planning-guide': '/services/paver-patio',
  'spring-landscape-maintenance-checklist': '/blog/seasonal-lawn-care-tips-iowa',
  'best-retaining-wall-materials-iowa': '/services/retaining-walls',
  'spring-landscaping-checklist-iowa': '/blog/seasonal-lawn-care-tips-iowa',
  'how-long-does-mulch-last': '/blog/mulch-types-comparison-iowa',
  'common-drainage-problems-iowa': '/blog/yard-grading-guide-iowa',
  'outdoor-living-trends-2025': '/blog/cedar-falls-outdoor-spaces',
  'concrete-vs-block-retaining-walls': '/services/retaining-walls',
  'natural-stone-vs-paver-patio': '/services/paver-patio',
  'lawn-aeration-importance-iowa': '/blog/lawn-repair-spring-iowa',
  'fire-pit-ideas-cedar-falls': '/blog/cedar-falls-outdoor-spaces',
  'commercial-landscaping-benefits': '/services/commercial-landscaping',
  'mulching-benefits-landscape-beds': '/blog/mulch-types-comparison-iowa',
  'shrub-installation-foundation-plantings': '/blog/flowering-shrubs-iowa',
  'rock-landscaping-ideas-iowa': '/blog/front-yard-landscaping-ideas',
  'sod-installation-tips-iowa': '/blog/hydroseeding-vs-sod-cedar-falls',
  'landscape-design-principles-iowa': '/blog/front-yard-landscaping-ideas',
  'grading-drainage-importance': '/blog/yard-grading-guide-iowa',
  'outdoor-kitchen-ideas-cedar-falls': '/blog/cedar-falls-outdoor-spaces',
  'landscape-lighting-ideas': '/blog/cedar-falls-outdoor-spaces',
  'paver-patio-maintenance-iowa': '/blog/patio-cost-guide-cedar-falls',
  'commercial-snow-removal-cedar-falls': '/blog/snow-removal-contracts-cedar-falls',
  'landscape-design-cost-cedar-falls': '/blog/landscaping-costs-cedar-falls',
  'excavation-prep-landscaping': '/services/excavation',
  'hedge-pruning-tips-iowa': '/blog/flowering-shrubs-iowa',
  'diy-vs-professional-landscaping': '/blog/iowa-landscaping-companies-comparison',
  'cedar-falls-landscaping-companies': '/blog/iowa-landscaping-companies-comparison',
  'cedar-falls-landscaping-timeline': '/services',
  'drainage-solutions-wet-yard': '/blog/yard-grading-guide-iowa',
  'best-paver-patterns-patios': '/services/paver-patio',
  'warranty-landscaping-work-iowa': '/blog/iowa-landscaping-companies-comparison',
  'lawn-mowing-tips-iowa': '/blog/lawn-care-cedar-falls-iowa',
  'block-wall-vs-poured-concrete': '/services/retaining-walls',
  'landscape-planning-budget': '/blog/landscaping-costs-cedar-falls',
  'boulder-landscaping-ideas': '/blog/front-yard-landscaping-ideas',
  'perennial-garden-design-iowa': '/blog/best-plants-for-iowa-landscapes',
  'iowa-landscaping-mistakes': '/blog/iowa-landscaping-companies-comparison',
  'how-to-hire-landscaper-iowa': '/blog/iowa-landscaping-companies-comparison',
  'backyard-privacy-landscaping': '/blog/evergreen-trees-iowa-screening',
  'fall-landscaping-checklist-iowa': '/blog/seasonal-lawn-care-tips-iowa',
  'lawn-weed-control-iowa': '/blog/lawn-repair-spring-iowa',
  'driveway-paver-installation': '/services/paver-driveway',
  'landscaping-roi-iowa': '/blog/landscaping-costs-cedar-falls',
  'cedar-falls-weather-landscaping': '/blog/best-plants-for-iowa-landscapes',
  'outdoor-fireplace-ideas': '/blog/cedar-falls-outdoor-spaces',
  'step-retaining-walls-garden': '/services/retaining-walls',
  'landscape-edging-ideas': '/blog/front-yard-landscaping-ideas',
  'retaining-wall-drainage-importance': '/services/retaining-walls',
  'sprinkler-system-winterization': '/blog/winter-landscaping-tips-iowa',
  'landscape-project-phases': '/learn/landscaping-project-timelines',
  'natural-stone-walkway-installation': '/services/paver-patio',
  'pergola-design-installation': '/blog/cedar-falls-outdoor-spaces',
  'landscaping-near-me-cedar-falls': '/services',
  'backyard-patio-design-guide': '/services/paver-patio',
  'iowa-hardscape-materials-comparison': '/services/paver-patio',
  'drought-tolerant-landscaping-iowa': '/blog/best-plants-for-iowa-landscapes',
  'concrete-retaining-wall-iowa': '/services/retaining-walls',
  'winterizing-landscape-beds': '/blog/winter-landscaping-tips-iowa',
  'brick-paver-patio-maintenance': '/blog/patio-cost-guide-cedar-falls',
  'yard-composition-fertilization': '/blog/lawn-fertilization-schedule-iowa',
  'garden-walkway-lighting': '/blog/cedar-falls-outdoor-spaces',
  'cedar-falls-landscaping-faq': '/faqs',
  'paver-patio-installation-cedar-falls': '/services/paver-patio',
  'pond-waterfall-installation-cedar-falls': '/services/ponds-water-features',
}

export const KEEP_LEARN_SLUGS = [
  'comparing-landscaping-estimates',
  'questions-before-hiring-landscaper',
  'preparing-landscaping-consultation',
  'landscaping-budget-planning',
  'landscaping-project-timelines',
  'seasonal-landscape-maintenance',
  'landscape-maintenance-expectations',
  'common-landscaping-mistakes',
]

/** @type {ReadonlySet<string>} */
export const KEEP_LEARN_SET = new Set(KEEP_LEARN_SLUGS)

/** @type {Record<string, string>} */
export const LEARN_REDIRECTS = {
  'why-yard-floods-when-it-rains': '/blog/yard-grading-guide-iowa',
  'do-i-need-a-retaining-wall': '/services/retaining-walls',
  'why-wont-grass-grow-in-my-yard': '/blog/lawn-repair-spring-iowa',
  'hydroseeding-cost': '/blog/hydroseeding-vs-sod-cedar-falls',
  'mulch-vs-rock-landscaping': '/blog/mulch-types-comparison-iowa',
  'best-grass-seed-for-iowa': '/blog/lawn-repair-spring-iowa',
  'planning-retaining-wall-project': '/services/retaining-walls',
  'choosing-patio-materials': '/services/paver-patio',
  'landscaping-material-comparison': '/blog/landscaping-costs-cedar-falls',
}

/** @param {string} slug */
export function isLiveCityHub(slug) {
  return LIVE_CITY_HUB_SET.has(slug)
}

/** @param {string} slug */
export function isKeptBlogSlug(slug) {
  return KEEP_BLOG_SET.has(slug)
}

/** @param {string} slug */
export function isKeptLearnSlug(slug) {
  return KEEP_LEARN_SET.has(slug)
}

/** City hub href: live hubs keep /{city}; others go to the service-area page. */
export function getCityHubHref(slug) {
  return isLiveCityHub(slug) ? `/${slug}` : SERVICE_AREA_PATH
}
