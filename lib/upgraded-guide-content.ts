/**
 * SEO recovery guide upgrades: APPEND-only material for kept guides.
 * Original guide bodies stay intact; these paragraphs fold in useful
 * non-duplicate topics from redirected articles plus a service CTA.
 */
import { allServices } from '@/lib/services'

type GuideSourcePost = { slug: string; content: string[] }

/** Primary service (and optional hub) targets each kept guide must surface. */
export const guidePrimaryServiceSlugs: Record<string, string[]> = {
  'best-plants-for-iowa-landscapes': ['landscape-installation'],
  'cedar-falls-outdoor-spaces': ['outdoor-living', 'paver-patio'],
  'evergreen-trees-iowa-screening': ['tree-planting'],
  'flowering-shrubs-iowa': ['shrub-installation'],
  'french-drain-cost-iowa': ['drainage'],
  'front-yard-landscaping-ideas': ['landscape-design'],
  'hydroseeding-vs-sod-cedar-falls': ['hydroseeding', 'sod-installation'],
  'iowa-landscaping-companies-comparison': ['landscape-installation', 'residential-landscaping'],
  'iowa-soil-types-landscaping': ['grading', 'drainage'],
  'landscaping-costs-cedar-falls': ['landscape-installation', 'paver-patio', 'retaining-walls'],
  'lawn-care-cedar-falls-iowa': ['lawn-care'],
  'lawn-repair-spring-iowa': ['lawn-care'],
  'mulch-types-comparison-iowa': ['mulching'],
  'perennial-flowers-iowa-gardens': ['landscape-installation'],
  'snow-removal-contracts-cedar-falls': ['snow-removal'],
  'tree-diseases-iowa-identification': ['tree-service'],
  'tree-planting-guide-cedar-falls': ['tree-planting'],
  'tree-removal-cedar-falls': ['tree-service'],
  'yard-grading-guide-iowa': ['grading', 'drainage'],
  'seasonal-landscape-calendar': ['landscape-maintenance'],
}

/** Guides that should also link the landscaping services hub. */
export const guideHubLinkSlugs = new Set([
  'iowa-landscaping-companies-comparison',
  'landscaping-costs-cedar-falls',
])

/**
 * Redirected blog/learn slugs whose useful paragraphs fold into each kept guide.
 * Derived from url-actions.csv "301 + merge content into guide" rows.
 */
export const guideMergeSourceSlugs: Record<string, string[]> = {
  'best-plants-for-iowa-landscapes': [
    'cedar-falls-weather-landscaping',
    'drought-tolerant-landscaping-iowa',
    'iowa-native-plants-landscaping',
    'perennial-garden-design-iowa',
    'shade-garden-plants-iowa',
  ],
  'cedar-falls-outdoor-spaces': [
    'fire-pit-ideas-cedar-falls',
    'garden-walkway-lighting',
    'landscape-lighting-ideas',
    'outdoor-fireplace-ideas',
    'outdoor-kitchen-ideas-cedar-falls',
    'outdoor-living-trends-2025',
    'pergola-design-installation',
  ],
  'evergreen-trees-iowa-screening': ['backyard-privacy-landscaping'],
  'flowering-shrubs-iowa': ['hedge-pruning-tips-iowa', 'shrub-installation-foundation-plantings'],
  'front-yard-landscaping-ideas': [
    'boulder-landscaping-ideas',
    'landscape-design-principles-iowa',
    'landscape-edging-ideas',
    'rock-landscaping-ideas-iowa',
    'mulch-vs-rock-landscaping',
  ],
  'hydroseeding-vs-sod-cedar-falls': ['sod-installation-tips-iowa', 'hydroseeding-cost'],
  'iowa-landscaping-companies-comparison': [
    'cedar-falls-landscaping-companies',
    'cedar-falls-landscaping-faq',
    'diy-vs-professional-landscaping',
    'how-to-hire-landscaper-iowa',
    'iowa-landscaping-mistakes',
    'warranty-landscaping-work-iowa',
    'common-landscaping-mistakes',
    'comparing-landscaping-estimates',
    'preparing-landscaping-consultation',
    'questions-before-hiring-landscaper',
  ],
  'landscaping-costs-cedar-falls': [
    'landscape-design-cost-cedar-falls',
    'landscape-planning-budget',
    'landscaping-roi-iowa',
    'landscaping-budget-planning',
    'landscaping-material-comparison',
  ],
  'lawn-repair-spring-iowa': [
    'lawn-aeration-importance-iowa',
    'lawn-disease-identification-iowa',
    'lawn-fertilization-schedule-iowa',
    'lawn-mowing-tips-iowa',
    'lawn-weed-control-iowa',
    'seasonal-lawn-care-tips-iowa',
    'yard-composition-fertilization',
    'best-grass-seed-for-iowa',
    'why-wont-grass-grow-in-my-yard',
  ],
  'mulch-types-comparison-iowa': ['how-long-does-mulch-last', 'mulching-benefits-landscape-beds'],
  'seasonal-landscape-calendar': [
    'fall-landscaping-checklist-iowa',
    'spring-landscape-maintenance-checklist',
    'spring-landscaping-checklist-iowa',
    'sprinkler-system-winterization',
    'winter-landscaping-tips-iowa',
    'winterizing-landscape-beds',
    'landscape-maintenance-expectations',
    'seasonal-landscape-maintenance',
  ],
  'snow-removal-contracts-cedar-falls': ['commercial-snow-removal-cedar-falls'],
  'tree-removal-cedar-falls': ['tree-stump-removal-cost'],
  'yard-grading-guide-iowa': [
    'common-drainage-problems-iowa',
    'drainage-solutions-wet-yard',
    'grading-drainage-importance',
    'rain-garden-installation-iowa',
    'yard-drainage-cost-cedar-falls',
    'why-yard-floods-when-it-rains',
  ],
}

/** Hand-authored extras for guides with few/no redirect merges, plus service CTAs. */
const guideHandAppend: Record<string, string[]> = {
  'french-drain-cost-iowa': [
    'On Cedar Falls and Waterloo clay lots, cost also moves with utility crossings, how far the trench runs to a legal outlet, and whether surface regrading has to happen in the same visit. A napkin number without walking the grade during rain is a guess — the A1 team scopes French drains, catch basins, and outlets together so you are not hiring twice.',
  ],
  'iowa-soil-types-landscaping': [
    'Black Hawk County clay is why patio bases go deep, planting holes go wide, and flat yards pond after spring storms. When you are ready to fix grade or water on your lot, start with Grading & Leveling and Drainage Solutions — same crew that reads the soil before recommending materials.',
  ],
  'lawn-care-cedar-falls-iowa': [
    'Commercial properties need the same agronomy on a tighter calendar. Snow Removal stays a separate commercial contract so summer turf visits are never mixed with storm dispatch. Want a written Lawn Care & Mowing plan for Cedar Falls or Waterloo? Call (319) 464-1889 to get on a route.',
  ],
  'perennial-flowers-iowa-gardens': [
    'Perennial beds that match sun and clay on Cedar Falls and Waterloo lots start on our Landscape Installation page. Gallery border beds show how we combine perennials with shrubs and mulch on real jobs — call (319) 464-1889 for a planting plan.',
  ],
  'tree-diseases-iowa-identification': [
    'For large or historic trees near homes and lines, we will tell you plainly when a certified arborist should weigh in before cutting starts. Pruning and removal options live on our Tree Service page — call (319) 464-1889 with photos from multiple angles.',
  ],
  'tree-planting-guide-cedar-falls': [
    'Right-tree, right-place planting for Cedar Falls and Waterloo lots is scoped on our Tree Planting page. Call (319) 464-1889 with utilities, sun, and mature-width notes so the tree still fits the house in twenty years.',
  ],
}

function serviceLabel(slug: string): string {
  return allServices.find((s) => s.slug === slug)?.name ?? slug
}

function buildServiceCta(guideSlug: string): string {
  const primary = guidePrimaryServiceSlugs[guideSlug] ?? []
  const names = primary.map(serviceLabel)
  const hub = guideHubLinkSlugs.has(guideSlug)
    ? ' Also browse our landscaping services hub for the full hiring menu.'
    : ''

  if (names.length === 0) {
    return `Ready to hire locally? Call (319) 464-1889 for a free on-site estimate in Cedar Falls or Waterloo — we typically respond within 24 hours.`
  }

  if (names.length === 1) {
    return `When you are ready to hire, start on our ${names[0]} page. Call (319) 464-1889 for a free on-site estimate in Cedar Falls or Waterloo — we typically respond within 24 hours.${hub}`
  }

  const list =
    names.length === 2
      ? `${names[0]} and ${names[1]}`
      : `${names.slice(0, -1).join(', ')}, and ${names[names.length - 1]}`
  return `When you are ready to hire, start with our ${list} pages. Call (319) 464-1889 for a free on-site estimate in Cedar Falls or Waterloo — we typically respond within 24 hours.${hub}`
}

function significantWords(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .split(/\W+/)
      .filter((w) => w.length > 4),
  )
}

function overlapRatio(paragraph: string, destWords: Set<string>): number {
  const words = significantWords(paragraph)
  if (words.size === 0) return 1
  let hit = 0
  for (const w of words) {
    if (destWords.has(w)) hit += 1
  }
  return hit / words.size
}

/**
 * Pick useful non-duplicate paragraphs from redirected source posts.
 * Caps per source and per guide so merges stay focused, not padded.
 */
export function pickMergeParagraphs(
  destinationContent: string[],
  sourcePosts: GuideSourcePost[],
  options?: { maxPerSource?: number; maxTotal?: number },
): string[] {
  const maxPerSource = options?.maxPerSource ?? 3
  const maxTotal = options?.maxTotal ?? 12
  const destWords = significantWords(destinationContent.join(' '))
  const picked: string[] = []
  const seen = new Set<string>()

  for (const source of sourcePosts) {
    let taken = 0
    for (const paragraph of source.content) {
      if (picked.length >= maxTotal) return picked
      if (taken >= maxPerSource) break
      if (paragraph.length < 120) continue
      const key = paragraph.slice(0, 80)
      if (seen.has(key)) continue
      if (overlapRatio(paragraph, destWords) > 0.52) continue
      // Skip CTAs that only push a quote without new topic value
      if (/^\s*(call |request a|ready to|contact us)/i.test(paragraph) && paragraph.length < 220) {
        continue
      }
      picked.push(paragraph)
      seen.add(key)
      taken += 1
      // Expand dest word set so later sources avoid re-covering the same ground
      for (const w of significantWords(paragraph)) destWords.add(w)
    }
  }

  return picked
}

/** Build append paragraphs for one guide: merges + hand extras + service CTA. */
export function buildGuideAppend(
  guideSlug: string,
  destinationContent: string[],
  sourcePostsBySlug: Map<string, GuideSourcePost>,
): string[] {
  const sourceSlugs = guideMergeSourceSlugs[guideSlug] ?? []
  const sources = sourceSlugs
    .map((slug) => sourcePostsBySlug.get(slug))
    .filter((p): p is GuideSourcePost => Boolean(p))

  const merges = pickMergeParagraphs(destinationContent, sources)
  const hand = guideHandAppend[guideSlug] ?? []
  const cta = buildServiceCta(guideSlug)

  // Avoid duplicating a hand/CTA line that already appears in the original
  const destJoined = destinationContent.join('\n')
  const extras = [...merges, ...hand].filter((p) => !destJoined.includes(p.slice(0, 60)))
  if (!destJoined.includes(cta.slice(0, 40))) extras.push(cta)
  return extras
}
