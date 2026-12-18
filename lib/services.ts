import { SEO_RECOVERY_KEEP_CITY_SERVICE_SET } from '@/lib/seo-recovery-data.mjs'

export type ServiceIconName =
  | 'trees'
  | 'home'
  | 'flower2'
  | 'tree-deciduous'
  | 'wrench'
  | 'droplets'
  | 'sprout'
  | 'snowflake'
  | 'layers'
  | 'layout-grid'
  | 'land-plot'
  | 'triangle-right'
  | 'shovel'
  | 'zap'
  | 'mountain'
  | 'building'
  | 'ruler'
  | 'tractor'
  | 'pickaxe'

export type Service = {
  slug: string
  icon: ServiceIconName
  name: string
  shortDesc: string
  longDesc: string
  anchorId: string
  featured?: boolean
  category?: 'landscaping' | 'hardscaping' | 'drainage' | 'outdoor-living' | 'commercial' | 'seasonal'
}

export const services: Service[] = [
  {
    slug: 'landscape-installation',
    icon: 'trees',
    name: 'Landscape Installation',
    shortDesc: 'New beds, walkways, and plantings planned and installed start to finish.',
    longDesc:
      'Need a fresh look for your yard? We handle the whole job: plant selection, soil prep, grading, mulching, and planting. We pick plants that work in Iowa and lay everything out so it looks good now and holds up through the seasons.',
    anchorId: 'installation',
    featured: true,
    category: 'landscaping',
  },
  {
    slug: 'lawn-care',
    icon: 'home',
    name: 'Lawn Care & Mowing',
    shortDesc: 'Weekly mowing programs plus aeration, fertilization, and weed control.',
    longDesc:
      'Lawn care here means the turf program: weekly mowing at Iowa height, aeration, fertilization, and weed control on a schedule. Bed pruning, mulching, and property-wide cleanup live on landscape maintenance when you need both.',
    anchorId: 'lawncare',
    category: 'landscaping',
  },
  {
    slug: 'preservation-restoration',
    icon: 'flower2',
    name: 'Preservation & Restoration',
    shortDesc: 'Fix neglected or damaged yards with practical solutions.',
    longDesc:
      "Overgrown beds, compacted soil, erosion damage. We figure out what's wrong and fix it. Soil repair, selective removal, replanting, and plant health treatments get neglected yards back on track.",
    anchorId: 'preservation',
    category: 'landscaping',
  },
  {
    slug: 'tree-service',
    icon: 'tree-deciduous',
    name: 'Tree Service',
    shortDesc: 'Pruning, removal, stump grinding, and disease management.',
    longDesc:
      'Routine trimming, full removal, stump grinding: the tree crew handles it safely. We also catch common Iowa tree diseases and pests before they spread.',
    anchorId: 'treeservice',
    category: 'landscaping',
  },
  {
    slug: 'landscape-maintenance',
    icon: 'wrench',
    name: 'Landscape Maintenance',
    shortDesc: 'Bed pruning, mulching, edging, and spring or fall property cleanup.',
    longDesc:
      'Landscape maintenance covers beds and plantings: pruning, edging, fresh mulch, and seasonal cleanups. Weekly turf mowing stays under lawn care. Fall cleanup is available where we already run seasonal routes for your property.',
    anchorId: 'maintenance',
    category: 'landscaping',
  },
  {
    slug: 'ponds-water-features',
    icon: 'droplets',
    name: 'Water Features',
    shortDesc: 'Custom ponds, waterfalls, and water gardens for your property.',
    longDesc:
      'A pond or waterfall adds sound and gives the yard a clear centerpiece. We design and install custom ponds, waterfalls, and pondless water gardens, plus seasonal opening and maintenance to keep them running through Iowa winters.',
    anchorId: 'ponds',
    featured: true,
    category: 'hardscaping',
  },
  {
    slug: 'hydroseeding',
    icon: 'sprout',
    name: 'Hydroseeding',
    shortDesc: 'Fast lawn establishment for new yards and bare spots.',
    longDesc:
      'Hydroseeding is the best way to establish a new lawn or fix large bare areas. We spray a mix of seed, mulch, and starter fertilizer that holds moisture and helps grass come in even across the whole area.',
    anchorId: 'irrigation',
    category: 'landscaping',
  },
  {
    slug: 'snow-removal',
    icon: 'snowflake',
    name: 'Snow Removal',
    shortDesc: 'Commercial snow clearing for parking lots, entries, and walkways.',
    longDesc:
      'Iowa winters are unpredictable. We provide contracted commercial snow removal for parking lots, drive lanes, sidewalks, and entry areas across Cedar Falls, Waterloo, and Black Hawk County so property managers are not scrambling after a storm.',
    anchorId: 'snow',
    category: 'seasonal',
  },
  {
    slug: 'landscape-design',
    icon: 'ruler',
    name: 'Landscape Design',
    shortDesc: 'Custom landscape plans built around your property and Iowa growing conditions.',
    longDesc:
      'Before the first shovel hits the dirt, a solid plan makes everything easier. We create custom landscape designs for sun exposure, drainage, hardscape layout, and plant selection so your installation goes smoothly from start to finish.',
    anchorId: 'landscapedesign',
    featured: true,
    category: 'landscaping',
  },
  {
    slug: 'drainage',
    icon: 'triangle-right',
    name: 'Drainage Solutions',
    shortDesc: 'French drains, grading, and surface drainage for Iowa properties.',
    longDesc:
      'Poor drainage kills grass and can damage foundations. We diagnose the problem and install French drains, regrading, catch basins, and downspout extensions built for Iowa rain and freeze-thaw cycles.',
    anchorId: 'drainage',
    featured: true,
    category: 'drainage',
  },
  {
    slug: 'excavation',
    icon: 'shovel',
    name: 'Excavation',
    shortDesc: 'Site prep, grading, and excavation for landscaping and construction projects.',
    longDesc:
      'Excavation is the starting point for major landscape work. We handle site clearing, cut and fill grading, trenching, and final grade prep in tight residential spaces with skid steers and mini excavators.',
    anchorId: 'excavation',
    category: 'drainage',
  },
  {
    slug: 'sod-installation',
    icon: 'land-plot',
    name: 'Sod Installation',
    shortDesc: 'New sod installed so you have a lawn now, not in two months.',
    longDesc:
      'Sod gives you an instant green lawn without months of waiting. We prep the soil, grade for drainage, install with tight seams, and walk you through watering and care for the first few weeks.',
    anchorId: 'sod',
    category: 'landscaping',
  },
  {
    slug: 'mulching',
    icon: 'zap',
    name: 'Mulching',
    shortDesc: 'Fresh mulch installation for beds, trees, and landscape areas.',
    longDesc:
      'Mulch does more than tidy up your beds. It holds moisture, blocks weeds, and protects roots through Iowa heat and cold. We weed, edge, and apply the right depth without piling against trunks or stems.',
    anchorId: 'mulching',
    category: 'landscaping',
  },
  {
    slug: 'rock-landscaping',
    icon: 'mountain',
    name: 'Rock Landscaping',
    shortDesc: 'River rock, boulders, and stone features for low-maintenance landscapes.',
    longDesc:
      'Rock landscaping is a durable, low-maintenance option where grass won\'t grow or mulch needs replacing every year. We install river rock, gravel, boulders, and dry creek beds with proper base prep for a natural look.',
    anchorId: 'rock',
    category: 'landscaping',
  },
  {
    slug: 'tree-planting',
    icon: 'tree-deciduous',
    name: 'Tree Planting',
    shortDesc: 'Iowa-hardy trees planted for shade, privacy, and the long haul.',
    longDesc:
      'A tree in the right spot is shade and privacy for decades. We pick Iowa-hardy species for your site, plant at the correct depth with amended soil, and set you up for healthy growth from day one.',
    anchorId: 'treeplanting',
    category: 'landscaping',
  },
  {
    slug: 'shrub-installation',
    icon: 'flower2',
    name: 'Shrub Installation',
    shortDesc: 'Foundation plantings, hedges, and ornamental shrubs for curb appeal.',
    longDesc:
      'Shrubs form the backbone of most residential landscapes. We install foundation plantings, privacy hedges, and ornamental shrubs with proper spacing and Iowa-hardy varieties for year-round interest.',
    anchorId: 'shrub',
    category: 'landscaping',
  },
  {
    slug: 'commercial-landscaping',
    icon: 'building',
    name: 'Commercial Landscaping',
    shortDesc: 'Landscape maintenance and installation for commercial properties.',
    longDesc:
      'Commercial properties need landscaping that looks professional year-round. We provide mowing, pruning, mulching, snow removal, and hardscape for office parks, retail centers, and HOAs with consistent scheduling and one invoice.',
    anchorId: 'commercial',
    category: 'commercial',
  },
  {
    slug: 'residential-landscaping',
    icon: 'home',
    name: 'Residential Landscaping',
    shortDesc: 'Full-service landscaping for Cedar Falls and Waterloo homes.',
    longDesc:
      'A yard you actually use, not just mow. Full overhauls, weekly mowing, seasonal cleanups: we handle design, install, and maintenance around your budget and how your family lives outside.',
    anchorId: 'residential',
    category: 'landscaping',
  },
  {
    slug: 'grading',
    icon: 'tractor',
    name: 'Grading & Leveling',
    shortDesc: 'Yard grading to fix drainage, level surfaces, and prepare for landscaping.',
    longDesc:
      'Proper grading solves drainage problems and creates level surfaces for patios, lawns, and gardens. We cut and fill low spots and direct water away from foundations so you notice the difference every time it rains.',
    anchorId: 'grading',
    category: 'drainage',
  },
  {
    slug: 'outdoor-living',
    icon: 'layout-grid',
    name: 'Outdoor Living Spaces',
    shortDesc: 'Fire pits, outdoor kitchens, patios, and custom entertainment areas.',
    longDesc:
      'Use your backyard the way you use the rest of your house. We design and build paver patios, fire pits, outdoor kitchens, and seating areas with lighting and plantings worked in around how you cook, eat, and hang out outside.',
    anchorId: 'outdoorliving',
    featured: true,
    category: 'outdoor-living',
  },
  {
    slug: 'paver-driveway',
    icon: 'layout-grid',
    name: 'Paver Driveways',
    shortDesc: 'Heavy-duty paver driveways built for vehicles and Iowa freeze-thaw.',
    longDesc:
      'A paver driveway upgrades curb appeal and outlasts cracked concrete or worn asphalt. We excavate deeper for vehicle loads, compact a thick aggregate base in lifts, set edge restraint, and lay interlocking patterns so your driveway stays level through Iowa freeze-thaw.',
    anchorId: 'paverdriveway',
    featured: true,
    category: 'hardscaping',
  },
]

export const hardscapeFeatures = [
  {
    slug: 'retaining-walls',
    name: 'Retaining Walls',
    shortDesc:
      'Block and stone walls for slopes, erosion, and curb appeal that lasts.',
    href: '/services/retaining-walls',
    oldHref: '/retaining-wall-in-cedar-falls',
  },
  {
    slug: 'paver-patio',
    name: 'Paver Patios',
    shortDesc: 'Custom patios built to handle Iowa weather and daily use.',
    href: '/services/paver-patio',
    oldHref: '/paver-patio-installation',
  },
  {
    slug: 'paver-driveway',
    name: 'Paver Driveways',
    shortDesc: 'Heavy-duty paver driveways built for vehicles and Iowa freeze-thaw.',
    href: '/services/paver-driveway',
    oldHref: '/paver-driveway-cedar-falls',
  },
  {
    slug: 'water-features',
    name: 'Water Features',
    shortDesc: 'Ponds and waterfalls that add movement and character to your yard.',
    href: '/services/ponds-water-features',
    oldHref: '/cedar-falls-water-features',
  },
  {
    slug: 'outdoor-living',
    name: 'Outdoor Living Spaces',
    shortDesc: 'Fire pits, outdoor kitchens, and patios for backyard entertaining.',
    href: '/services/outdoor-living',
    oldHref: '',
  },
]

/** Legacy SEO landing page URLs (preserved; linked from home/footer). */
export const legacyLandingPageHrefs: Partial<Record<string, string>> = {
  'retaining-walls': '/retaining-wall-in-cedar-falls',
  'paver-patio': '/paver-patio-installation',
  'paver-driveway': '/paver-driveway-cedar-falls',
  'ponds-water-features': '/cedar-falls-water-features',
}

/** Ranking landing URLs linked from nav, footer, sitemap, and homepage hardscape cards. */
export const RANKING_LANDING_PATHS = [
  '/landscaping-services-in-cedar-falls',
  '/retaining-wall-in-cedar-falls',
  '/paver-patio-installation',
  '/paver-driveway-cedar-falls',
  '/cedar-falls-water-features',
] as const

export function getServicePageHref(slug: string): string {
  return getLegacyLandingPageHref(slug) ?? `/services/${slug}`
}

export function getLegacyLandingPageHref(slug: string): string | undefined {
  return legacyLandingPageHrefs[slug]
}

/**
 * Exploratory market city slugs (keep in sync with CITY_MARKET_REGISTRY).
 * Duplicated here to avoid a services ↔ location-service-registry import cycle.
 */
export const EXPLORATORY_CITY_SLUGS = new Set([
  'waverly',
  'denver',
  'jesup',
  'parkersburg',
  'dike',
])

/** City×service URL, ranking landing, town hub, or service canonical after SEO recovery. */
export function getCityServicePageHref(citySlug: string, serviceSlug: string): string {
  const ranking = getLegacyLandingPageHref(serviceSlug)
  if (ranking) return ranking
  // Exploratory city×service pages are consolidated to /services/{slug}.
  if (EXPLORATORY_CITY_SLUGS.has(citySlug)) {
    return `/services/${serviceSlug}`
  }
  const path = `/${citySlug}/${serviceSlug}`
  // Kept town-by-service pages from docs/seo/url-actions-2026-12-17.csv
  if (SEO_RECOVERY_KEEP_CITY_SERVICE_SET.has(path)) {
    return path
  }
  // Primary hubs: thin city×service pages consolidate to the town hub.
  if (citySlug === 'cedar-falls' || citySlug === 'waterloo') {
    return `/${citySlug}`
  }
  // Secondary towns: thin city×service pages consolidate to the service canonical.
  return `/services/${serviceSlug}`
}

const hardscapeCitySlugMap: Record<string, string> = {
  'retaining-walls': 'retaining-walls',
  'paver-patio': 'paver-patio',
  'paver-driveway': 'paver-driveway',
  'water-features': 'ponds-water-features',
  'outdoor-living': 'outdoor-living',
}

/** City hub cards: ranking landings win so we do not emit thin city×service duplicates. */
export function getHardscapeFeatureHref(citySlug: string, featureSlug: string, legacyHref?: string): string {
  const serviceSlug = hardscapeCitySlugMap[featureSlug] ?? featureSlug
  const ranking = getLegacyLandingPageHref(serviceSlug) ?? legacyHref
  if (ranking) return ranking
  return getCityServicePageHref(citySlug, serviceSlug)
}

export const hardscapeServices: Service[] = [
  {
    slug: 'retaining-walls',
    icon: 'layers',
    name: 'Retaining Walls',
    shortDesc:
      'Block and stone walls for slopes, erosion, and curb appeal that lasts.',
    longDesc:
      'Sloped lots need walls that handle runoff and stop erosion while giving you flat, usable yard space. We build segmental block and natural stone retaining walls with proper drainage and base prep for Iowa freeze-thaw.',
    anchorId: 'retainingwalls',
    featured: true,
    category: 'hardscaping',
  },
  {
    slug: 'paver-patio',
    icon: 'layout-grid',
    name: 'Paver Patios',
    shortDesc: 'Custom patios built to handle Iowa weather and daily use.',
    longDesc:
      'A well-built paver patio gives you a solid outdoor space that holds up to Iowa weather and daily use. We handle excavation, base prep, edge restraint, and pattern layout so your patio stays level and drains right for years.',
    anchorId: 'paverpatio',
    featured: true,
    category: 'hardscaping',
  },
]

export type ProblemSolution = {
  problem: string
  solution: string
}

export const serviceProblemSolutions: Record<string, ProblemSolution[]> = {
  'retaining-walls': [
    { problem: 'Your sloped yard is unusable and keeps eroding every time it rains', solution: 'A retaining wall terraces the slope into flat, usable space while holding back soil. You gain a level yard for patios, gardens, or play areas without erosion washing it away.' },
    { problem: 'Water runs down the hill toward your foundation every storm', solution: 'A retaining wall with integrated drainage redirects water away from your house. The gravel backfill and drain pipe behind the wall collect and channel water to a safe outlet.' },
    { problem: 'Iowa freeze-thaw cycles cause the ground to shift and damage structures', solution: 'Segmental block walls flex slightly through freeze-thaw without cracking. Proper base compaction and gravel drainage prevent heaving that destroys rigid walls.' },
  ],
  'paver-patio': [
    { problem: 'Your concrete patio cracked and settled after a few Iowa winters', solution: 'Pavers flex through freeze-thaw cycles without cracking. The compacted aggregate base and edge restraint keep the surface level and stable year after year.' },
    { problem: 'Rainwater pools on your current patio and runs toward the house', solution: 'We install every paver patio with a precise slope away from your foundation. The base layers are graded for drainage before the first paver goes down.' },
    { problem: 'You want an outdoor space but need it to match your home and budget', solution: 'Pavers come in dozens of colors, shapes, and patterns at various price points. We design a patio that fits your style and budget without compromising quality.' },
  ],
  'paver-driveway': [
    { problem: 'Your concrete or asphalt driveway is cracked, heaved, and looks worn out', solution: 'Interlocking pavers flex through Iowa freeze-thaw without the slab cracks that ruin concrete and asphalt. Individual units can be reset or replaced if anything settles later.' },
    { problem: 'You want a driveway that can handle daily vehicle traffic without sinking', solution: 'We excavate deeper than a patio and compact crushed aggregate in lifts to create a base rated for vehicle loads. Proper depth and compaction keep the surface level under cars and trucks.' },
    { problem: 'Your current driveway drains poorly or sends water toward the garage', solution: 'Every paver driveway is graded with the right slope so water sheds away from the garage and foundation. Edge restraint and polymeric joint sand keep the surface locked in place.' },
  ],
  'ponds-water-features': [
    { problem: 'Your backyard feels flat and lacks a centerpiece or visual interest', solution: 'A custom water feature adds movement, sound, and something worth building the rest of the yard around. Even a small pondless waterfall changes how the whole space feels.' },
    { problem: 'You want a pond but worry about Iowa winter damage', solution: 'We design every water feature with winterization in mind. Pumps are removable, liners are rated for freeze-thaw, and we offer seasonal opening and closing services.' },
    { problem: 'The sound of traffic and neighbors carries into your outdoor space', solution: 'Running water from a waterfall or stream creates natural white noise that masks unwanted sounds. The louder the water feature, the more privacy you gain.' },
  ],
  'landscape-installation': [
    { problem: 'Your yard has bare patches, overgrown areas, and no clear plan', solution: 'We start fresh with a complete plan: grading, soil prep, plant selection, and installation. The result is a yard where everything fits together and works with your property.' },
    { problem: 'You bought plants that looked good at the nursery but died in Iowa clay', solution: 'We select plants proven to thrive in Black Hawk County soil and climate. Proper soil preparation and planting technique give them the best start.' },
    { problem: 'DIY landscaping projects never look as polished as professional work', solution: 'Professional installation means proper spacing, clean edges, correct planting depth, and materials that hold up. The finished look is night and day from DIY.' },
  ],
  'lawn-care': [
    { problem: 'Your lawn is patchy, weedy, and never looks as good as the neighbors', solution: 'A scheduled program of mowing, fertilization, aeration, and weed control builds thick, healthy turf that naturally crowds out weeds.' },
    { problem: 'You spend every weekend mowing and still cannot keep up', solution: 'Weekly professional mowing frees your weekends. We handle the trimming, edging, and blowing so your lawn looks maintained without your time.' },
    { problem: 'Crabgrass and broadleaf weeds take over no matter what you spray', solution: 'Pre-emergent applied at the right time stops crabgrass before it germinates. Post-emergent spot treatment handles what gets through.' },
  ],
  'landscape-maintenance': [
    { problem: 'Your landscape beds look overgrown and weedy by midsummer', solution: 'Regular pruning, weeding, and edging keep beds looking sharp through the whole growing season. We catch problems before they take over.' },
    { problem: 'Mulch fades and thins out, leaving beds looking tired by August', solution: 'Annual mulch refresh in spring restores color and weed suppression. We apply the right depth (2-3 inches) for maximum benefit.' },
    { problem: 'You do not have time to keep up with seasonal yard work', solution: 'A maintenance plan covers spring cleanup, pruning, mulching, fertilization, and fall cleanup. Your yard stays on schedule without your effort.' },
  ],
  'tree-service': [
    { problem: 'Dead or dying trees near your house are a storm liability', solution: 'Professional removal with rigging or crane access takes them down safely without damaging your home, roof, or landscaping.' },
    { problem: 'Overgrown branches scrape your roof and drop debris constantly', solution: 'Selective pruning removes problem branches, improves tree structure, and reduces storm damage risk. The tree stays healthy and looks better.' },
    { problem: 'An old stump takes up space and sprouts new growth every year', solution: 'Stump grinding removes the stump below grade. The area can be seeded, sodded, or planted over immediately.' },
  ],
  'hydroseeding': [
    { problem: 'You have a large bare area that needs grass but sod is too expensive', solution: 'Hydroseeding covers large areas at a fraction of sod cost. The seed, mulch, and fertilizer mix germinates evenly across the entire area.' },
    { problem: 'Broadcasting seed by hand leaves thin patches and washouts', solution: 'Hydroseeding applies seed uniformly with a tackifier that holds it in place. The mulch layer retains moisture for better germination rates.' },
    { problem: 'Erosion is washing away topsoil on your new construction site', solution: 'The hydroseed slurry bonds to the soil surface, holding it in place while grass establishes. It is the most effective erosion control for bare slopes.' },
  ],
  'snow-removal': [
    { problem: 'Your commercial lot is still buried when tenants and customers arrive', solution: 'Seasonal commercial contracts put your property on a priority route. Parking lots, entries, and walkways are cleared to the contracted trigger so opening hours are not a scramble.' },
    { problem: 'Ice on walkways and entries creates slip-and-fall exposure', solution: 'Pre-treatment and post-clearing ice management reduce bonding and improve traction on the surfaces your people actually use.' },
    { problem: 'One storm leaves dumpster pads and loading docks blocked after the main lot is clear', solution: 'We map priority zones with property managers before winter — including dumpster pads, docks, and ADA routes — so the whole site opens, not just the front row of stalls.' },
  ],
  'landscape-design': [
    { problem: 'You have ideas for your yard but cannot turn them into a real plan', solution: 'We create scaled site plans with specific plant selections, hardscape placement, and phased implementation. Your vision becomes a buildable blueprint.' },
    { problem: 'You want to landscape over time but need a master plan first', solution: 'A phased design lets you install in stages while keeping the big picture intact. Each phase builds toward the completed landscape.' },
    { problem: 'Contractors gave you conflicting advice and you are not sure who is right', solution: 'A professional landscape design provides clear specifications that any contractor can follow. You get competitive bids on the same scope of work.' },
  ],
  'drainage': [
    { problem: 'Standing water lingers in your yard for days after every rain', solution: 'French drains collect subsurface water and carry it to a safe outlet. The perforated pipe and gravel trench give water a path out of your yard.' },
    { problem: 'Water seeps into your basement every time it rains hard', solution: 'Regrading, downspout extensions, and surface drainage redirect water away from your foundation. Combined, these solutions keep your basement dry.' },
    { problem: 'Low spots in your lawn stay muddy and kill the grass every year', solution: 'Catch basins at low points collect surface water and pipe it away. The area drains completely, and grass can grow without drowning.' },
  ],
  'excavation': [
    { problem: 'Your yard needs major grading but you have no way to move the dirt', solution: 'Our skid steers and mini excavators handle cut and fill grading efficiently. We reshape the terrain for drainage, patios, and lawns.' },
    { problem: 'You are installing a patio or retaining wall and need the site prepped', solution: 'Precision excavation removes the right amount of soil to the right depth. Proper base preparation prevents settling and drainage problems later.' },
    { problem: 'Tree stumps and buried debris block your landscaping plans', solution: 'Excavation equipment removes stumps, roots, rocks, and debris. We clear the site so your landscape project starts with a clean slate.' },
  ],
  'sod-installation': [
    { problem: 'You need an established lawn immediately, not in 6 weeks', solution: 'Sod gives you instant green grass. We install it in one day and you have a usable lawn within 2-3 weeks.' },
    { problem: 'Hydroseeding failed on your property due to erosion or poor germination', solution: 'Sod eliminates germination risk. The grass is already mature and rooted. Proper soil prep ensures it establishes quickly.' },
    { problem: 'Your new construction yard is bare dirt and turning into a mud pit', solution: 'Sod stabilizes the soil immediately. No more mud tracked into the house, and the lawn looks established from day one.' },
  ],
  'mulching': [
    { problem: 'Your landscape beds look tired and weeds are taking over', solution: 'Fresh mulch at 2-3 inches suppresses weeds, holds moisture, and gives beds a clean, uniform look. You notice the difference the same day we finish.' },
    { problem: 'You mulched last year but it faded, thinned out, and looks bad', solution: 'Annual mulch refresh restores color and depth. We weed and edge first, then apply fresh mulch for a like-new look every spring.' },
    { problem: 'Mulch is piled against your tree trunks and they are showing rot', solution: 'We apply mulch at the correct depth (2-3 inches) and keep it pulled back from trunks and stems. Proper technique prevents moisture-related damage.' },
  ],
  'rock-landscaping': [
    { problem: 'You are tired of replacing mulch every year in your landscape beds', solution: 'Rock landscaping is a one-time installation that never needs replacement. The upfront cost is higher, but you save on annual mulching forever.' },
    { problem: 'A drainage swale or low spot in your yard stays muddy and ugly', solution: 'A dry creek bed made of river rock channels water while looking decorative. It solves the drainage problem and adds visual interest.' },
    { problem: 'You want a low-maintenance yard but do not want it to look barren', solution: 'Rock gardens with boulders, river rock, and drought-tolerant plants create a striking landscape that needs minimal water and no annual mulch.' },
  ],
  'tree-planting': [
    { problem: 'Your yard has no shade and the south side of your house bakes in summer', solution: 'Strategic shade tree planting on the south and west sides reduces cooling costs. Proper species selection ensures the tree thrives without outgrowing the space.' },
    { problem: 'Previous trees died because they were planted too deep or in the wrong spot', solution: 'We plant every tree at the correct depth with the root flare exposed. Species are matched to sun exposure, soil type, and mature space requirements.' },
    { problem: 'You want privacy from neighbors but do not want a fence', solution: 'Evergreen trees and large shrubs create a natural privacy screen that looks better than a fence and provides wildlife habitat.' },
  ],
  'shrub-installation': [
    { problem: 'Your foundation looks bare and the house seems to sit on the ground', solution: 'Foundation plantings of shrubs frame your home, soften the transition from house to ground, and add significant curb appeal.' },
    { problem: 'Previous shrubs outgrew their space and now block windows and walkways', solution: 'We select compact, slow-growing varieties that stay within their allotted space. No more constant pruning to keep them from taking over.' },
    { problem: 'Neighbors can see right into your patio and living room windows', solution: 'A privacy hedge of dense shrubs creates a living screen that blocks sight lines and reduces noise. Evergreen varieties provide year-round privacy.' },
  ],
  'commercial-landscaping': [
    { problem: 'Your commercial property looks neglected and tenants are complaining', solution: 'Scheduled landscape maintenance keeps your property looking professional. Mowing, pruning, mulching, and weeding on a consistent schedule.' },
    { problem: 'Snow and ice make your parking lot and walkways dangerous in winter', solution: 'Commercial snow removal contracts with pre-treatment and priority response keep your property safe and accessible through every storm.' },
    { problem: 'Coordinating multiple landscaping vendors is eating your time', solution: 'One contract, one point of contact, one monthly bill. We handle maintenance, hardscape, snow removal, and seasonal work.' },
  ],
  'residential-landscaping': [
    { problem: 'Your yard has never had professional landscaping and shows it', solution: 'From design through installation, we rebuild the yard from the ground up. Grading, plants, hardscape, and lighting all work together so the finished result looks intentional.' },
    { problem: 'You want to enjoy your yard but maintenance is overwhelming', solution: 'We offer maintenance plans that keep your landscape looking its best. Mowing, pruning, mulching, and seasonal care on autopilot.' },
    { problem: 'Previous DIY projects never look pulled together or finished', solution: 'Professional design and installation means clean edges, proper spacing, correct materials, and a finished look that DIY cannot match.' },
  ],
  'grading': [
    { problem: 'Your yard is so bumpy and uneven that mowing is difficult', solution: 'Lawn leveling and grading smooth out bumps and fill low spots. The result is a flat, even surface that mows cleanly and looks great.' },
    { problem: 'Water runs toward your house and seeps into the basement', solution: 'Regrading creates proper slope away from the foundation. Laser-guided grading ensures the slope is consistent and effective.' },
    { problem: 'A new patio or retaining wall needs a level, properly graded base', solution: 'Final grading prepares the site for hardscape installation. Proper base grade prevents settling and drainage problems in the finished project.' },
  ],
  'preservation-restoration': [
    { problem: 'Your yard was neglected and now the soil is compacted and plants are dying', solution: 'We assess soil health, amend as needed, remove dead plants, and replant with appropriate species. A care plan keeps things on track.' },
    { problem: 'Erosion is washing away topsoil and creating gullies in your yard', solution: 'Erosion control measures like retaining walls, French drains, and erosion-control plantings stop soil loss and stabilize the ground.' },
    { problem: 'Overgrown shrubs and trees have taken over and need to be reset', solution: 'Selective removal, pruning, and replanting restore balance. The landscape gets a fresh start without a complete tear-out.' },
  ],
  'outdoor-living': [
    { problem: 'Your backyard sits empty when it could be where people gather', solution: 'A paver patio with a built-in fire pit, outdoor kitchen, and seating gives you an outdoor room you will actually use.' },
    { problem: 'You want to entertain but have no defined spaces for cooking and lounging', solution: 'Multi-level patios create distinct zones for dining, cooking around a fire, and lounging. Each zone has its own purpose and flow.' },
    { problem: 'Your current setup is a grill on a concrete slab and nowhere to sit', solution: 'A complete outdoor living design integrates cooking, dining, and seating areas. We add lighting and landscaping so the space works from day to night.' },
  ],
}

export type ServiceFAQ = {
  question: string
  answer: string
}

export type ServiceProcessStep = {
  title: string
  description: string
}

export const defaultProcessSteps: ServiceProcessStep[] = [
  {
    title: 'Consultation',
    description: 'We meet you on site, walk the lot, and talk through what you want to spend.',
  },
  {
    title: 'Planning',
    description: 'We coordinate scheduling, permits, and site prep so the work goes smoothly without delays.',
  },
  {
    title: 'Execution',
    description: 'Our crew does the work the right way: safe setup, solid workmanship, and a finished job that holds up.',
  },
  {
    title: 'Cleanup',
    description: 'Every job site is thoroughly cleaned. We remove debris and restore disturbed areas before we leave.',
  },
  {
    title: 'Final Walkthrough',
    description: 'We review the completed work with you, answer questions, and make sure everything meets your expectations.',
  },
]

export const serviceProcessSteps: Record<string, ServiceProcessStep[]> = {
  'retaining-walls': [
    {
      title: 'Site Assessment & Design',
      description:
        'We evaluate slope, soil conditions, drainage, and wall height to plan a retaining wall that meets local code and handles Iowa weather.',
    },
    {
      title: 'Excavation & Base Prep',
      description:
        'A compacted gravel base and proper footing depth give your retaining wall the stability it needs on local slopes.',
    },
    {
      title: 'Drainage & Backfill',
      description:
        'Perforated drain pipe, gravel backfill, and geogrid where needed manage water behind the wall through freeze-thaw cycles.',
    },
    {
      title: 'Block or Stone Installation',
      description:
        'Segmental block or natural stone is set level course by course with caps and finish details that match your home.',
    },
  ],
  'paver-patio': [
    {
      title: 'Layout & Excavation',
      description:
        'We mark the patio footprint, excavate to the right depth, and account for slope away from your foundation.',
    },
    {
      title: 'Base & Compaction',
      description:
        'Layers of compacted aggregate create a stable base engineered for Iowa freeze-thaw and heavy patio use.',
    },
    {
      title: 'Edge Restraint & Pavers',
      description:
        'Edge restraint is set, pavers are laid in your chosen pattern, and joints are filled with polymeric sand.',
    },
    {
      title: 'Final Compaction & Cleanup',
      description:
        'The surface is compacted, edges are finished, and the area is cleaned up so your new paver patio is ready to use.',
    },
  ],
  'paver-driveway': [
    {
      title: 'Layout & Excavation',
      description:
        'We mark the driveway footprint, excavate 12 to 18 inches for vehicle loads, and grade for drainage away from the garage and foundation.',
    },
    {
      title: 'Base & Compaction',
      description:
        'Crushed aggregate is placed and compacted in lifts to create a deep, stable base engineered for cars, trucks, and Iowa freeze-thaw.',
    },
    {
      title: 'Edge Restraint & Pavers',
      description:
        'Edge restraint locks the perimeter, then pavers are laid in a load-bearing pattern like herringbone and joints are filled with polymeric sand.',
    },
    {
      title: 'Final Compaction & Cleanup',
      description:
        'The surface is compacted, borders are finished, and the driveway is cleaned so it is ready for daily vehicle use.',
    },
  ],
  'ponds-water-features': [
    {
      title: 'Design Consultation',
      description:
        'We discuss your vision, whether that is a koi pond, pondless waterfall, or stream, and design a water feature that fits your yard and budget.',
    },
    {
      title: 'Excavation & Basin Setup',
      description:
        'The site is excavated and lined or fitted with a pondless reservoir, sized for proper water volume and circulation.',
    },
    {
      title: 'Pump, Filtration & Rockwork',
      description:
        'Pumps, filters, and plumbing are installed, then natural stone and boulders are placed for a finished look.',
    },
    {
      title: 'Landscaping & Startup',
      description:
        'Plants, lighting, and mulch complete the install. We walk you through startup and offer seasonal maintenance plans.',
    },
  ],
  'landscape-design': [
    {
      title: 'Site Consultation & Needs Assessment',
      description:
        'We walk your property, discuss how you use the space, take measurements, and note sun patterns, drainage, and existing features.',
    },
    {
      title: 'Concept Development',
      description:
        'We create initial design concepts with plant selection, hardscape placement, and layout options that fit your budget and goals.',
    },
    {
      title: 'Final Design & Plant Plan',
      description:
        'A detailed scaled plan is prepared with specific plant varieties, hardscape materials, lighting locations, and phased implementation options.',
    },
    {
      title: 'Installation or Handoff',
      description:
        'We can install the design for you or provide the final plans if you prefer to install it yourself or over multiple phases.',
    },
  ],
  'drainage': [
    {
      title: 'Diagnosis & Assessment',
      description:
        'We identify problem areas, check grading, inspect downspout routing, and determine the root cause of drainage issues on your property.',
    },
    {
      title: 'Solution Design',
      description:
        'We design a drainage solution, whether that is a French drain, catch basin, regrading, or a combination, sized for your property\'s water volume and soil conditions.',
    },
    {
      title: 'Installation',
      description:
        'Trenches are dug, pipe and drainage materials are installed, grading is adjusted, and everything is connected to appropriate outlets.',
    },
    {
      title: 'Restoration & Testing',
      description:
        'Disturbed areas are restored with sod or seed, and the system is tested under rain or hose water to confirm proper flow and drainage.',
    },
  ],
  'sod-installation': [
    {
      title: 'Soil Preparation',
      description:
        'We remove existing vegetation, amend soil as needed, and grade the area for proper drainage before laying sod.',
    },
    {
      title: 'Sod Laying',
      description:
        'Fresh sod is laid in staggered rows with tight seams to prevent gaps and promote even root establishment.',
    },
    {
      title: 'Rolling & Watering',
      description:
        'The sod is rolled to ensure good soil-to-root contact and thoroughly watered to kickstart the rooting process.',
    },
    {
      title: 'Establishment Care',
      description:
        'We provide detailed care instructions for watering, mowing, and fertilizing during the critical first 3-4 weeks of establishment.',
    },
  ],
  'outdoor-living': [
    {
      title: 'Design & Planning',
      description:
        'We talk through how you want to use the space: dining, cooking, lounging, fire. Then we lay out a plan where those zones connect without feeling cramped.',
    },
    {
      title: 'Hardscape Installation',
      description:
        'Patio base is prepared and installed, fire pit or kitchen foundation is set, and all hardscape surfaces are built to spec.',
    },
    {
      title: 'Features & Finishes',
      description:
        'Fire features, outdoor kitchen components, lighting, and seating walls are installed and connected to utilities as needed.',
    },
    {
      title: 'Landscaping & Final Detail',
      description:
        'Plantings, mulch, and decorative gravel complete the space. We walk through everything with you and make sure it is ready to use.',
    },
  ],
  'landscape-installation': [
    {
      title: 'Consultation & Design',
      description:
        'We meet you on site, talk through what you want, and draw a plan with plants, hardscape, and a build order that can happen in phases.',
    },
    {
      title: 'Planning & Material Ordering',
      description:
        'We flag permit needs during planning, then handle material ordering, scheduling, and utility locating so installation stays on track.',
    },
    {
      title: 'Site Preparation & Grading',
      description:
        'We grade for drainage, prep the soil, and set the foundation for beds, walkways, and any hardscape features.',
    },
    {
      title: 'Installation',
      description:
        'Our crew installs plants, beds, hardscape, and all features following the approved plan with proper techniques for lasting results.',
    },
    {
      title: 'Cleanup & Final Walkthrough',
      description:
        'We clean the job site thoroughly and walk through the completed project with you so everything meets your expectations.',
    },
  ],
  'residential-landscaping': [
    {
      title: 'Consultation & Design',
      description:
        'We walk the property, talk budget, and sketch a plan that fits the house and how you actually use the yard.',
    },
    {
      title: 'Planning & Preparation',
      description:
        'We line up materials, dates, and site prep so the job does not stall halfway through.',
    },
    {
      title: 'Installation',
      description:
        'Our crew handles grading, planting, hardscape, and the rest of the install with the same care on the details as on the big pieces.',
    },
    {
      title: 'Cleanup & Walkthrough',
      description:
        'We clean every inch of the job site and walk through the completed work with you to make sure you are happy with the result.',
    },
  ],
  'tree-service': [
    {
      title: 'On-Site Tree Assessment',
      description:
        'We evaluate tree health, size, lean, and proximity to structures, power lines, and landscaping. This determines whether pruning, removal, or treatment is the right call.',
    },
    {
      title: 'Removal Plan & Setup',
      description:
        'We choose the safest method, whether that is a crane, bucket truck, or sectional rigging, based on access and hazard level. Utility locating and permits are handled when required.',
    },
    {
      title: 'Controlled Removal',
      description:
        'Our crew removes the tree in sections, lowering each piece safely to protect your lawn, roof, fence, and surrounding plantings.',
    },
    {
      title: 'Stump Grinding & Cleanup',
      description:
        'We grind the stump below grade, haul off brush and logs, and rake the work area so your property is clean and ready for replanting or sod.',
    },
    {
      title: 'Final Walkthrough',
      description:
        'We review the completed work with you, discuss replanting or landscaping options, and answer any questions about the cleared area.',
    },
  ],
  'lawn-care': [
    {
      title: 'Initial Lawn Assessment',
      description:
        'We walk your property to identify grass type, soil conditions, weed pressure, and problem areas like bare spots or compacted soil.',
    },
    {
      title: 'Customized Care Program',
      description:
        'We build a lawn care program for Cedar Falls, Iowa yards: mowing, fertilization, aeration, and weed control timed to the Black Hawk County growing season.',
    },
    {
      title: 'Regular Service Visits',
      description:
        'Our crew mows at the correct height, edges as needed, and applies treatments on schedule to keep your lawn thick and healthy.',
    },
    {
      title: 'Seasonal Adjustments',
      description:
        'Spring startup, summer drought management, fall aeration, and pre-emergent weed control are timed for Iowa conditions.',
    },
  ],
  'landscape-maintenance': [
    {
      title: 'Property Walkthrough',
      description:
        'We assess beds, shrubs, trees, and lawn areas to understand what your landscape needs and how often each area requires attention.',
    },
    {
      title: 'Maintenance Schedule Setup',
      description:
        'We establish a recurring schedule for pruning, mulching, edging, fertilization, and seasonal cleanups that fits your property.',
    },
    {
      title: 'Regular Service Visits',
      description:
        'Our crew handles pruning, bed work, mulch refresh, weed control, and general upkeep on each scheduled visit.',
    },
    {
      title: 'Seasonal Cleanups',
      description:
        'Spring and fall cleanups remove debris, cut back perennials, and prepare beds and lawns for the next growing season.',
    },
  ],
  'preservation-restoration': [
    {
      title: 'Site Assessment & Diagnosis',
      description:
        'We evaluate soil health, drainage, plant condition, and erosion damage to identify what is causing the decline.',
    },
    {
      title: 'Restoration Plan',
      description:
        'We outline selective removal, soil amendment, erosion control, and replanting steps prioritized by urgency and budget.',
    },
    {
      title: 'Restoration Work',
      description:
        'Our crew removes dead or overgrown plant material, amends soil, installs erosion controls, and replants with Iowa-hardy species.',
    },
    {
      title: 'Care Plan Handoff',
      description:
        'We walk you through watering, mulching, and ongoing care so the restored landscape stays healthy long-term.',
    },
  ],
  'hydroseeding': [
    {
      title: 'Site Prep & Soil Testing',
      description:
        'We remove existing vegetation, test soil, and amend as needed so the seedbed is ready for even germination.',
    },
    {
      title: 'Grading & Seedbed Preparation',
      description:
        'The area is graded for drainage and raked smooth so hydroseed slurry makes good contact with the soil surface.',
    },
    {
      title: 'Hydroseed Application',
      description:
        'Seed, mulch, fertilizer, and tackifier are sprayed in one pass for even coverage across the entire area.',
    },
    {
      title: 'Establishment Care',
      description:
        'We provide watering instructions and a timeline for mowing and fertilizing during the critical first 3-4 weeks.',
    },
  ],
  'snow-removal': [
    {
      title: 'Property Assessment & Contract Setup',
      description:
        'We walk your driveways, walkways, and parking areas to map surfaces, access points, and priority zones before winter.',
    },
    {
      title: 'Pre-Storm Preparation',
      description:
        'Before forecasted storms, we pre-treat walkways and steps with de-icer to reduce ice bonding and make clearing faster.',
    },
    {
      title: 'Snow Clearing',
      description:
        'Our crew plows, blows, or shovels based on accumulation, surface type, and access, clearing to your contracted depth.',
    },
    {
      title: 'Ice Treatment & Follow-Up',
      description:
        'After clearing, we treat remaining ice on steps and walkways. Follow-up visits handle drifting and refreeze events.',
    },
  ],
  'excavation': [
    {
      title: 'Site Assessment & Utility Locate',
      description:
        'We evaluate access, soil conditions, and scope of work. Utility lines are located before any digging begins.',
    },
    {
      title: 'Equipment Selection & Setup',
      description:
        'We choose the right machine, whether that is a skid steer, mini excavator, or track loader, based on access, depth, and material volume.',
    },
    {
      title: 'Excavation & Grading',
      description:
        'Our operator clears, digs, trenches, or grades to spec with attention to drainage slope and compaction requirements.',
    },
    {
      title: 'Material Haul-Off or Placement',
      description:
        'Excavated soil is removed or repositioned on site. Gravel and base material is placed and compacted when needed.',
    },
    {
      title: 'Site Cleanup',
      description:
        'We restore disturbed areas, remove debris, and leave the site ready for the next phase of your project.',
    },
  ],
  'mulching': [
    {
      title: 'Bed Assessment',
      description:
        'We walk your beds to check mulch depth, weed pressure, and any plants that need trimming before fresh mulch goes down.',
    },
    {
      title: 'Weeding & Edging',
      description:
        'Beds are weeded and edges are redefined with a clean line between mulch and lawn or hardscape.',
    },
    {
      title: 'Mulch Application',
      description:
        'Fresh mulch is spread to a uniform 2-3 inch depth, kept back from tree trunks and plant stems.',
    },
    {
      title: 'Cleanup & Final Check',
      description:
        'We blow or sweep mulch off hardscape surfaces and walk the property to make sure every bed looks clean and finished.',
    },
  ],
  'rock-landscaping': [
    {
      title: 'Design & Layout',
      description:
        'We mark bed edges, dry creek paths, and boulder placements to match your landscape design and drainage needs.',
    },
    {
      title: 'Base Prep & Weed Barrier',
      description:
        'The area is excavated to depth, compacted, and lined with landscape fabric to prevent weeds and stone migration.',
    },
    {
      title: 'Stone Installation',
      description:
        'River rock, gravel, boulders, or flagstone steppers are placed and leveled for a natural, finished appearance.',
    },
    {
      title: 'Cleanup & Walkthrough',
      description:
        'We remove excess material, clean hardscape surfaces, and walk through the completed work with you.',
    },
  ],
  'tree-planting': [
    {
      title: 'Site & Species Selection',
      description:
        'We evaluate sun exposure, soil type, mature size, and your goals to recommend the right tree species and planting location.',
    },
    {
      title: 'Planting Hole Preparation',
      description:
        'The hole is dug wide and shallow with amended backfill so roots spread outward rather than circling downward.',
    },
    {
      title: 'Tree Installation',
      description:
        'The tree is set with the root flare at grade, backfilled, and watered in to eliminate air pockets around the root ball.',
    },
    {
      title: 'Mulching & Staking',
      description:
        'A 3-foot mulch ring is applied without piling against the trunk. Staking is added only when wind exposure requires it.',
    },
    {
      title: 'Care Instructions',
      description:
        'We walk you through the watering schedule for the first two years and answer questions about long-term tree care.',
    },
  ],
  'shrub-installation': [
    {
      title: 'Design & Plant Selection',
      description:
        'We select shrub varieties for your goals, whether that is foundation planting, a privacy hedge, or seasonal color, matched to Iowa conditions.',
    },
    {
      title: 'Bed Prep & Soil Amendment',
      description:
        'Planting beds are edged, weeded, and amended with compost or planting mix to give shrubs a strong start.',
    },
    {
      title: 'Shrub Installation',
      description:
        'Shrubs are spaced for mature size, planted at correct depth, and watered in at the root zone.',
    },
    {
      title: 'Mulching & Cleanup',
      description:
        'Fresh mulch is applied at proper depth and the work area is cleaned so beds look finished from day one.',
    },
  ],
  'commercial-landscaping': [
    {
      title: 'Property Assessment & Proposal',
      description:
        'We walk the site, review current conditions, and build a maintenance or installation proposal that matches your property type.',
    },
    {
      title: 'Service Schedule & Crew Assignment',
      description:
        'Mowing, pruning, mulching, and snow removal are scheduled on consistent days with a dedicated crew assigned to your account.',
    },
    {
      title: 'Regular Maintenance Visits',
      description:
        'Our crew handles scheduled work, including mowing, bed maintenance, pruning, and seasonal cleanups, on time and to spec.',
    },
    {
      title: 'Seasonal Enhancements & Reporting',
      description:
        'Spring mulch refresh, fall cleanup, and seasonal color rotations keep the property looking professional year-round.',
    },
  ],
  'grading': [
    {
      title: 'Site Survey & Drainage Assessment',
      description:
        'We identify low spots, water flow patterns, and foundation proximity to plan grading that moves water where it should go.',
    },
    {
      title: 'Grading Plan & Equipment Setup',
      description:
        'We determine cut-and-fill balance or laser-grade requirements and bring the right equipment for your property size.',
    },
    {
      title: 'Cut, Fill, or Laser Grade',
      description:
        'Soil is moved, compacted in lifts, and finished to the correct slope, typically 1 inch per foot away from structures.',
    },
    {
      title: 'Finish Grade & Restoration',
      description:
        'The surface is smoothed and ready for sod, seed, or hardscape. Disturbed areas are restored so the yard looks clean.',
    },
  ],
}

export type ServiceExtendedContent = {
  heading: string
  paragraphs: string[]
  relatedBlogSlug?: string
}

export const serviceExtendedContent: Record<string, ServiceExtendedContent> = {
  'landscape-installation': {
    heading: 'Complete Landscape Installation for Cedar Falls and Waterloo Homes',
    paragraphs: [
      'A full install starts at the dirt. Grading, soil, beds, hardscape, then planting, in that order, so each layer does its job.',
      'We start with the site and plants that survive Iowa. Soil prep, drainage if the lot needs it, mulch and edging, then planting at the right depth and spacing. It should look finished when we leave, and better after a couple of seasons.',
    ],
  },
  'lawn-care': {
    heading: 'Lawn Care and Mowing Programs in Cedar Falls, Iowa',
    paragraphs: [
      'Lawn care on this page means the turf program: weekly mowing at Iowa height, seasonal aeration, timed fertilization, and weed control before crabgrass owns the lawn. Black Hawk County clay and freeze-thaw need that calendar, not a one-off cut.',
      'We set the schedule for your turf type, soil, and sun across College Hill, North Cedar, Waterloo, and nearby routes. Gallery lawn after shots show the finish quality we deliver on real Cedar Falls lots — your estimate covers square footage and obstacles, not a one-size route price.',
      'Peggy G. wrote on Google that A1 has been a valuable resource for years, including lawn care. Bed pruning, mulching, and property-wide spring or fall cleanup belong on landscape maintenance when you need both.',
    ],
  },
  'preservation-restoration': {
    heading: 'Restoring Neglected Landscapes',
    paragraphs: [
      'Yards fall behind for many reasons, including overgrown plantings, compacted soil, erosion, or damage from storms and pests. We assess what is salvageable, what needs removal, and what it takes to get the landscape healthy again.',
      'Our restoration work includes selective pruning and removal, soil amendment and grading repairs, replanting with Iowa-hardy varieties, and plant health treatments for trees and shrubs under stress. We focus on practical fixes that restore curb appeal and long-term performance.',
    ],
  },
  'tree-service': {
    heading: 'Safe, Professional Tree Service in Cedar Falls, Waterloo, and Black Hawk County',
    paragraphs: [
      'Mature trees add shade, privacy, and property value, but they also need skilled care. We provide pruning, hazard removal, stump grinding, and disease management with equipment sized for residential properties and crews trained for safe work around structures.',
      'Our tree service includes crown thinning and deadwood removal to reduce storm risk, stump grinding after removals, and diagnosis of common Iowa tree pests and diseases. For large or historic trees near homes and lines, we will tell you plainly when a certified arborist should weigh in before cutting starts.',
      'Peggy G. mentioned planting trees among the work A1 has handled over the years on Google. Call with photos and access notes so we can plan the drop zone before we arrive.',
    ],
  },
  'landscape-maintenance': {
    heading: 'Bed and Property Landscape Maintenance',
    paragraphs: [
      'Landscape maintenance covers beds and plantings: pruning, bed edging, mulch refresh, and spring or fall cleanups on a schedule matched to Iowa seasons. Weekly turf mowing stays under lawn care so programs stay clear.',
      'We tailor visits to foundation beds, privacy hedges, ornamental plantings, and seasonal color. Fall cleanup is offered on properties where we already run seasonal routes. Regular visits catch problems early and keep the finished look your landscape was designed for.',
    ],
  },
  'retaining-walls': {
    heading: 'Why Local Homeowners Choose Our Retaining Walls',
    paragraphs: [
      'Retaining walls are one of the most practical upgrades for sloped Cedar Falls and Waterloo properties. A properly installed wall stops soil erosion, protects foundations and driveways, and turns steep ground into flat, usable yard space for patios, gardens, or play areas.',
      'Iowa freeze-thaw cycles punish walls built without drainage. Every retaining wall we install includes gravel backfill, drain pipe, and proper base compaction (segmental block as the standard, natural stone as a premium option) so walls stand for decades. See a hillside Cedar Falls project for real constraints, then use the retaining wall cost guide when you are budgeting before the estimate visit.',
    ],
    relatedBlogSlug: 'landscaping-costs-cedar-falls',
  },
  'paver-patio': {
    heading: 'Paver Patios Built for Iowa Weather',
    paragraphs: [
      'A paver patio is one of the best investments you can make in outdoor living. Unlike poured concrete, pavers flex through Iowa freeze-thaw without cracking, and individual units can be replaced if needed.',
      'We excavate to the right depth, compact the aggregate base in lifts, set edge restraint, and finish with polymeric joint sand. Natural stone, fire pits, and outdoor kitchen integration are available for complete outdoor living spaces that drain well and hold up through years of use.',
    ],
    relatedBlogSlug: 'cedar-falls-outdoor-spaces',
  },
  'paver-driveway': {
    heading: 'Paver Driveways Built for Vehicle Loads',
    paragraphs: [
      'A paver driveway is one of the strongest curb appeal upgrades you can make. Unlike asphalt that softens in summer and concrete that cracks in winter, interlocking pavers flex through Iowa freeze-thaw and can be repaired one unit at a time.',
      'Driveways need a deeper base than patios. We excavate 12 to 18 inches, compact crushed aggregate in lifts, set rigid edge restraint, and lay interlocking patterns like herringbone so the surface stays level under daily vehicle traffic for decades.',
    ],
    relatedBlogSlug: 'landscaping-costs-cedar-falls',
  },
  'ponds-water-features': {
    heading: 'Custom Water Features for Cedar Falls and Waterloo Properties',
    paragraphs: [
      'Water features add movement, sound, and a natural centerpiece to any landscape. From compact pondless waterfalls for smaller yards to full koi ponds with streams and bridges, we design and install water features that fit what is already in your yard.',
      'Every water feature installation includes proper pump sizing, filtration, and winterization planning. We work with natural stone and boulders to create features that look like they belong on your property, not a kit dropped in the yard.',
    ],
  },
  'hydroseeding': {
    heading: 'Fast Lawn Establishment with Hydroseeding',
    paragraphs: [
      'Hydroseeding covers large areas quickly with a slurry of seed, mulch, and starter fertilizer sprayed evenly across prepared soil. The mulch layer holds moisture, protects seed from birds, and helps grass germinate evenly across slopes and bare lots.',
      'Our hydroseeding process includes soil preparation, seed selection for Iowa conditions, and application at the right rate for your site. It costs less than sod for large areas and establishes faster than hand-seeded lawns, making it ideal for new construction and erosion control.',
    ],
  },
  'snow-removal': {
    heading: 'Commercial Snow Removal for Cedar Falls and Waterloo Properties',
    paragraphs: [
      'Iowa storms do not wait for a convenient opening time. Our contracted commercial snow removal covers parking lots, drive lanes, entryways, sidewalks, and high-traffic walkways with plowing, hand work where equipment cannot go, and ice treatment so tenants, customers, and staff can get in safely.',
      'Property managers: the first call should tell us site address, property type, access notes (gates, dumpsters, loading docks), which surfaces must be clear by opening, and whether you need pre-treat or ice management. We map priority zones before winter, monitor forecasts, and dispatch by contract priority. Seasonal pricing locks in before the first storm. Call (319) 464-1889 or request a commercial quote online. For contract terms, see our snow removal contracts guide.',
    ],
    relatedBlogSlug: 'snow-removal-contracts-cedar-falls',
  },
  'landscape-design': {
    heading: 'Landscape Design Engagements for Cedar Falls and Waterloo',
    paragraphs: [
      'This page is for hiring a design engagement. Bring photos, a rough budget range, how you use the yard, and any drainage or access constraints. We create scaled site plans that account for sun, existing trees, drainage, views, and traffic flow for Cedar Falls and Waterloo lots.',
      'You leave with printed plans, plant lists sized for Iowa hardiness, hardscape placement, and a phased build timeline when you want to install over more than one season. Budget ranges for design fees live on the landscape design cost guide. Installation and hardscape hiring stay on their service pages.',
    ],
    relatedBlogSlug: 'landscaping-costs-cedar-falls',
  },
  'drainage': {
    heading: 'Solving Drainage Problems on Cedar Falls and Waterloo Properties',
    paragraphs: [
      'Standing water, soggy lawns, and basement moisture are signs your yard needs better drainage. We diagnose the root cause, whether that is poor grading, compacted soil, inadequate downspout routing, or a high water table, and install targeted solutions.',
      'French drains, catch basins, channel drains, and regrading are the tools we use on Iowa clay. Price questions belong on the yard drainage cost guide for Cedar Falls. Hire intent stays here: walk the lot, pick the fix, and get a written estimate.',
    ],
    relatedBlogSlug: 'yard-grading-guide-iowa',
  },
  'outdoor-living': {
    heading: 'Outdoor Living Spaces Designed for Iowa Evenings',
    paragraphs: [
      'A good outdoor living space gets you outside more. Paver patios give you a solid base. Fire pits add warmth on cool evenings. Outdoor kitchens with built-in grills, counter space, and storage make cooking outside part of the routine, not a special occasion.',
      'We think about how cooking, dining, and lounging areas connect. Lighting, plantings, and hardscape finishes are worked in so the space feels like part of the house, not an afterthought. Gallery stories — raised paver patio, patio with fire pit — show how grade, drainage, and seating work on real Cedar Falls lots.',
      'Ashley K. wrote on Google that after comparing estimates they settled on A1 and could not have been happier. From a small fire pit patio to a full outdoor kitchen with a pergola, we build spaces people use.',
    ],
    relatedBlogSlug: 'cedar-falls-outdoor-spaces',
  },
  'excavation': {
    heading: 'Excavation for Local Landscape Jobs',
    paragraphs: [
      'Excavation is the first step in most big landscape jobs. We handle site clearing, rough and finish grading, trenching for drainage and utilities, and dig-outs for patios, retaining walls, and water features. Our equipment fleet includes skid steers and mini excavators sized for residential access.',
      'Proper excavation prevents future problems. Correct base preparation prevents hardscape settling. Proper grading prevents water damage. We take the time to get the foundation right on every job.',
    ],
  },
  'sod-installation': {
    heading: 'Sod Installation for Iowa Yards',
    paragraphs: [
      'Sod is a lawn you can walk on without waiting six weeks for seed. We grade, amend if needed, lay tight seams, and walk you through watering for the first two weeks.',
      'We check the soil, knock down low spots, and roll the sod so the roots sit on dirt, not air. You get a watering schedule for those first two weeks, which is when the lawn either takes or it does not.',
    ],
  },
  'mulching': {
    heading: 'Mulch Installation for Iowa Beds',
    paragraphs: [
      'Fresh mulch gives beds a clean, finished look while protecting plant roots from temperature swings and moisture loss. We weed and edge first, then apply mulch at a consistent 2–3 inch depth without piling against trunks or stems.',
      'We offer shredded hardwood, dyed, and cedar mulch options depending on your beds and aesthetic goals. Annual mulch refresh keeps weeds down, retains soil moisture through Iowa summers, and restores color when last year\'s mulch has faded and thinned.',
    ],
  },
  'rock-landscaping': {
    heading: 'Low-Maintenance Rock Landscaping for Iowa Properties',
    paragraphs: [
      'Rock landscaping replaces annual mulch with durable stone that lasts for years. River rock, pea gravel, boulders, and dry creek beds solve drainage problems and add visual interest in areas where grass struggles or maintenance is a burden.',
      'We install weed barrier fabric, proper base prep, and edge restraint so stone stays in place and looks natural. Rock gardens, dry creek beds, and decorative stone beds give you a polished landscape with minimal ongoing upkeep.',
    ],
  },
  'tree-planting': {
    heading: 'Tree Planting for Cedar Falls and Waterloo Properties',
    paragraphs: [
      'The right tree in the right spot is shade and privacy for a long time. We pick Iowa-hardy species for your soil, sun, and space, then plant at the correct depth with amended backfill.',
      'We look at the site first, recommend species that fit, plant them right, mulch the ring, and tell you how to water. Trees planted too deep or in the wrong hole are the ones that fail in year two.',
    ],
  },
  'shrub-installation': {
    heading: 'Foundation Plantings and Shrubs That Perform in Iowa',
    paragraphs: [
      'Shrubs anchor most residential landscapes: foundation plantings, privacy hedges, and ornamental accents that provide structure year-round. We install shrubs at proper spacing with varieties suited to Iowa winters and your property\'s sun and drainage.',
      'Bed prep, soil amendment where it is needed, correct planting depth, and a first layer of mulch. Privacy hedge, foundation beds, or mixed plantings: we space shrubs for the size they will be, not the size they are in the pot.',
    ],
  },
  'commercial-landscaping': {
    heading: 'Commercial Landscape Maintenance for Cedar Falls and Waterloo',
    paragraphs: [
      'Commercial landscaping here means kept grounds: office parks, retail fronts, HOAs, apartments, and industrial lots that need mowing, bed care, and seasonal work on a written schedule across Cedar Falls, Waterloo, and Black Hawk County.',
      'Benefits property managers notice: consistent curb appeal for tenants and customers, one point of contact instead of juggling vendors, and documentation that matches insurance and HOA expectations. Hardscape add-ons at entries and common areas can ride the same relationship.',
      'One schedule, one invoice, one call for growing-season maintenance. Winter plowing and ice management are scoped on the commercial snow removal page so summer grounds and storm contracts stay separate.',
    ],
    relatedBlogSlug: 'snow-removal-contracts-cedar-falls',
  },
  'residential-landscaping': {
    heading: 'Full-Service Residential Landscaping in Cedar Falls, Waterloo, and Black Hawk County',
    paragraphs: [
      'Design, install, and upkeep for the way you actually use the yard. Full overhauls, weekly mowing, seasonal cleanups, scoped to budget.',
      'Need a new patio and plantings, a drainage fix, or a maintenance plan? One contractor handles the whole job. Cedar Falls and Waterloo homeowners get one crew from design through install and seasonal care.',
    ],
  },
  'grading': {
    heading: 'Yard Grading and Leveling for Local Properties',
    paragraphs: [
      'Water pooling near your foundation, soggy low spots, and uneven surfaces are grading problems. We cut and fill to direct runoff away from structures, level areas for patios and lawns, and prepare sites for sod, seed, or hardscape installation.',
      'Our grading work uses laser-level equipment and compacted fill where needed so finished surfaces hold their shape through Iowa freeze-thaw cycles. Proper grading is the foundation for healthy lawns, dry basements, and hardscape that does not settle.',
    ],
  },
}

export const servicesHubFaqs: ServiceFAQ[] = [
  {
    question: 'What landscaping services do you offer?',
    answer:
      'We offer full landscaping services including retaining wall installation, paver patio installation, water features, landscape installation, lawn care, tree service, landscape maintenance, hydroseeding, and snow removal.',
  },
  {
    question: 'Do you serve areas outside Cedar Falls?',
    answer:
      'Yes. We serve Waterloo and Black Hawk County, Iowa, including Hudson, Evansdale, Elk Run Heights, Dunkerton, and La Porte City. We are based in Cedar Falls at 503 Bergstrom Blvd.',
  },
  {
    question: 'Do you offer free estimates?',
    answer:
      'Yes. We provide free on-site estimates for landscaping and hardscaping projects. Call us or request a quote online.',
  },
  {
    question: 'Are you licensed and insured?',
    answer:
      'Yes. A1 Property Services is a licensed Iowa contractor with liability insurance on every job.',
  },
]

export const serviceBenefits: Record<string, string[]> = {
  'landscape-installation': [
    'Full design and install from grading to final planting',
    'Plants picked for Iowa growing conditions',
    'Walkways, patios, and retaining walls where you need them',
    'Soil prep and timing that helps plants establish',
  ],
  'lawn-care': [
    'Mowing at the right height for Iowa grass',
    'Core aeration to loosen compacted soil',
    'Fertilizer timed for Cedar Falls, Waterloo, and Black Hawk County growing season',
    'Weed control for the weeds actually in your lawn',
  ],
  'preservation-restoration': [
    'We check soil health, drainage, and plant condition first',
    'Pruning, removal, and replanting to get things back in shape',
    'Erosion fixes and soil amendment for damaged spots',
    'Plant health care matched to local trees and shrubs',
  ],
  'tree-service': [
    'Pruning and thinning for tree health and storm safety',
    'Tree removal with stump grinding when you need a clean slate',
    'Diagnosis and treatment for common Iowa tree problems',
    'Storm damage cleanup across Cedar Falls, Waterloo, and Black Hawk County',
  ],
  'landscape-maintenance': [
    'Pruning, edging, and bed work through the year',
    'Fresh mulch to hold moisture and keep weeds down',
    'Spring and fall cleanups with debris haul-off',
    'Fertilization and plant checks on a regular schedule',
  ],
  'ponds-water-features': [
    'Pondless waterfalls, koi ponds, and custom water gardens',
    'Pump, filtration, and circulation sized for your feature',
    'Seasonal opening, closing, and maintenance plans',
    'Landscape lighting to showcase water features at night',
  ],
  'hydroseeding': [
    'Seed, mulch, and fertilizer applied in one pass',
    'Good erosion control on slopes and bare ground',
    'Even germination with a moisture-holding mulch layer',
    'Cost-effective for new lawns, overseeding, and big areas',
  ],
  'snow-removal': [
    'Commercial parking lots, entries, and walkways on priority routes',
    'Dumpster pads, docks, and ADA routes mapped before the first storm',
    'Pre-treatment and ice management where the contract includes it',
    'Clear quote path for property managers: location, access, and scope',
  ],
  'retaining-walls': [
    'Drainage and gravel backfill for Iowa freeze-thaw',
    'Segmental block and natural stone to match your home',
    'Compacted base for long-term stability on slopes',
    'Tiered walls that give you flat, usable yard space',
  ],
  'paver-patio': [
    'Excavation and compacted base done to spec',
    'Wide range of paver colors, textures, and patterns',
    'Edge restraint and joint sand so pavers stay level',
    'Fire pits, seat walls, and lighting if you want them',
  ],
  'paver-driveway': [
    'Deep excavated base compacted for vehicle loads',
    'Interlocking patterns built for driveways and daily traffic',
    'Edge restraint and polymeric sand so pavers stay locked',
    'Colors, borders, and patterns that match your home',
  ],
  'landscape-design': [
    'Custom scaled plans for your property and budget',
    'Plant selection for Iowa hardiness zones and conditions',
    'Phased implementation so you can build over time',
    'Hardscape, lighting, and irrigation integration',
  ],
  'drainage': [
    'On-site diagnosis of drainage problems',
    'French drains, catch basins, and surface drainage',
    'Grading solutions for flat and sloped properties',
    'Downspout and gutter water routing away from foundations',
  ],
  'excavation': [
    'Site clearing and preparation for construction',
    'Cut and fill grading for proper drainage',
    'Trenching for utilities, drainage, and footings',
    'Skid steer and mini excavator for tight access',
  ],
  'sod-installation': [
    'Soil preparation and amendment before laying sod',
    'Professional installation with tight staggered seams',
    'Rolling and initial watering for root establishment',
    'Care instructions for successful lawn establishment',
  ],
  'mulching': [
    'Weeding and edging beds before mulch application',
    'Proper 2-3 inch depth without trunk contact',
    'Shredded hardwood, dyed, or cedar options available',
    'Annual service to keep beds fresh and weed-free',
  ],
  'rock-landscaping': [
    'River rock, pea gravel, flagstone, and boulder options',
    'Weed barrier fabric installation under all stone',
    'Dry creek beds, rock gardens, and pathways',
    'Zero-maintenance alternative to mulched beds',
  ],
  'tree-planting': [
    'Species selection for Iowa climate and conditions',
    'Proper hole preparation and soil amendment',
    'Correct planting depth and staking when needed',
    'Deep watering and care instructions after planting',
  ],
  'shrub-installation': [
    'Foundation plantings and privacy hedges',
    'Proper spacing for mature plant size',
    'Soil preparation and planting at correct depth',
    'Iowa-hardy varieties with year-round interest',
  ],
  'commercial-landscaping': [
    'Scheduled maintenance for professional appearance',
    'Snow removal and ice management for properties',
    'Hardscape installation for entries and common areas',
    'Single-contact billing and scheduling for property managers',
  ],
  'residential-landscaping': [
    'Complete design-build services for homes',
    'Custom outdoor living spaces and gardens',
    'Weekly or biweekly maintenance plans',
    'Free estimates and transparent project pricing',
  ],
  'grading': [
    'Drainage correction to protect foundations',
    'Lawn leveling for bumpy or uneven yards',
    'Slope correction to prevent soil erosion',
    'Final grading for sod, seed, or hardscape prep',
  ],
  'outdoor-living': [
    'Paver patios and natural stone entertainment areas',
    'Custom fire pits and fire tables',
    'Outdoor kitchen design and installation',
    'Integrated lighting, plantings, and hardscape',
  ],
}

export const serviceFaqs: Record<string, ServiceFAQ[]> = {
  'landscape-installation': [
    {
      question: 'How much does a full landscape installation cost?',
      answer: 'Cost depends on property size, design complexity, plant selection, and any hardscape features. We provide free on-site estimates with a detailed written quote before any work begins.',
    },
    {
      question: 'How long does a landscape installation take?',
      answer: 'Typical residential landscape installations take 1 to 3 weeks depending on scope. We provide a clear timeline during the estimate process and keep you updated throughout.',
    },
    {
      question: 'Do you handle both design and installation?',
      answer: 'Yes. We handle design, plant selection, grading, planting, and hardscape. Bring your own plans if you have them.',
    },
    {
      question: 'What kind of plants work best?',
      answer: 'We select plants proven to thrive in Cedar Falls and Waterloo clay soil and climate. Native perennials, Iowa-hardy shrubs, and cool-season grasses perform best and require less water and maintenance.',
    },
    {
      question: 'Do you remove existing landscaping before installing new?',
      answer: 'Yes. Demolition and removal of existing plants, hardscape, and debris is included in our landscape installation process. We start with a clean slate.',
    },
    {
      question: 'Can you work around existing trees and features?',
      answer: 'Yes. We design around mature trees, existing hardscape, and utility lines. Preservation of healthy trees is a priority in every landscape installation we do.',
    },
    {
      question: 'Do you offer maintenance after installation?',
      answer: 'Yes. We offer ongoing landscape maintenance plans to keep your new installation looking its best. Weekly or biweekly visits include pruning, weeding, and bed care.',
    },
    {
      question: 'What is included in the soil preparation?',
      answer: 'Soil preparation includes grading, amendment with compost or topsoil as needed, tillage to break up compaction, and final raking. Good soil prep is the foundation of every successful landscape installation.',
    },
    {
      question: 'Can you install irrigation with the landscape?',
      answer: 'Yes. We can integrate drip irrigation for beds and spray irrigation for lawns into your landscape installation. Irrigation is planned during the design phase for optimal coverage.',
    },
    {
      question: 'How do I prepare my property for landscape installation?',
      answer: 'We handle everything. You do not need to do anything except discuss your vision with us. We manage all site prep, material delivery, and cleanup.',
    },
    {
      question: 'What payment options are available?',
      answer: 'We accept major credit cards, checks, and cash. Payment is due upon completion of the work. We provide detailed invoices for all landscape installation projects.',
    },
  ],
  'lawn-care': [
    {
      question: 'Do you offer lawn care in Cedar Falls, Iowa?',
      answer:
        'Yes. Lawn care in Cedar Falls, Iowa is a core service: weekly mowing, aeration, fertilization, and weed control for homes and businesses in Cedar Falls, Waterloo, and Black Hawk County.',
    },
    {
      question: 'How often do you mow lawns?',
      answer: 'We typically mow weekly during the growing season, adjusting frequency based on growth rate, rainfall, and seasonal conditions across Cedar Falls, Waterloo, and Black Hawk County.',
    },
    {
      question: 'Do you offer lawn fertilization programs?',
      answer: 'Yes. We offer customized fertilization programs with applications timed for Iowa growing conditions. Programs include pre-emergent weed control, balanced fertilization, and aeration.',
    },
    {
      question: 'Can you handle large properties?',
      answer: 'Yes. We handle residential and commercial properties of all sizes. Contact us for a quote based on your specific property.',
    },
    {
      question: 'What type of grass works best for Cedar Falls and Waterloo lawns?',
      answer: 'Kentucky bluegrass and tall fescue are the top choices for Cedar Falls and Waterloo lawns. Bluegrass provides a dense, dark green turf while fescue offers better drought tolerance.',
    },
    {
      question: 'How do you handle weed control in lawns?',
      answer: 'We use a combination of pre-emergent herbicides in spring to prevent crabgrass and broadleaf weeds, plus targeted post-emergent spot treatment for any that break through.',
    },
    {
      question: 'When should I aerate my lawn in Iowa?',
      answer: 'Early fall (September to October) is the best time for core aeration in Iowa. Spring aeration is also effective. We coordinate aeration with overseeding and fertilization.',
    },
    {
      question: 'Do you offer organic lawn care options?',
      answer: 'We offer organic-based fertilizer options for homeowners who prefer natural lawn care. Programs include compost tea applications and organic weed control methods.',
    },
    {
      question: 'What is the best mowing height for Iowa lawns?',
      answer: 'We recommend mowing at 3 to 4 inches throughout the growing season. Taller grass shades the soil, retains moisture, and develops deeper roots.',
    },
    {
      question: 'How do I know if my lawn needs lime?',
      answer: 'Iowa soil is often acidic. A soil test will tell you the pH. We can arrange soil testing and apply lime in fall or spring if needed to balance pH for optimal grass growth.',
    },
    {
      question: 'Can you repair dog spots in my lawn?',
      answer: 'Yes. We can overseed and top-dress urine spots in lawns. A regular fertilization and watering program helps the lawn recover faster.',
    },
    {
      question: 'Do you edge driveways and walkways?',
      answer: 'Yes. Every lawn care visit includes trimming and edging along driveways, walkways, patios, and landscape beds for a clean, finished appearance.',
    },
  ],
  'preservation-restoration': [
    {
      question: 'What does landscape restoration include?',
      answer: 'Restoration means fixing damaged or neglected yards. We check the soil, pull dead plants, replant, and set up care so things recover.',
    },
    {
      question: 'Can you fix erosion problems in my yard?',
      answer: 'Yes. We assess drainage patterns and install solutions like retaining walls, French drains, regrading, and erosion-control plantings to stop soil loss and protect your property.',
    },
    {
      question: 'How long does it take to restore a neglected landscape?',
      answer: 'Initial restoration work is typically done in 1 to 2 weeks. Full recovery as plants establish can take one growing season. We provide a care plan for each stage.',
    },
  ],
  'tree-service': [
    {
      question: 'Do you remove trees close to houses?',
      answer: 'Yes. Our crew is experienced with tight-access removals near structures. We use rigging techniques to safely lower branches and sections without damaging your property.',
    },
    {
      question: 'How much does tree removal cost?',
      answer: 'Cost depends on tree size, location, condition, and accessibility. We provide free estimates and can assess the job accurately once we see the tree on your property.',
    },
    {
      question: 'Do you offer stump grinding?',
      answer: 'Yes. We include stump grinding as part of our tree removal service or as a standalone job if you have existing stumps that need to be removed.',
    },
  ],
  'landscape-maintenance': [
    {
      question: 'What is included in landscape maintenance?',
      answer: 'Maintenance includes pruning, bed edging, weeding, mulch refreshing, fertilization, and seasonal cleanup. Plans are customized to your property and can include lawn mowing as well.',
    },
    {
      question: 'How often do you service properties?',
      answer: 'Most clients are on weekly or biweekly schedules during the growing season (April through October), with reduced frequency in winter for snow removal.',
    },
    {
      question: 'Do you offer commercial landscape maintenance?',
      answer: 'Yes. We provide maintenance services for commercial properties including HOA common areas, office parks, and retail centers across Cedar Falls, Waterloo, and Black Hawk County.',
    },
  ],
  'ponds-water-features': [
    {
      question: 'How much does a water feature cost?',
      answer:
        'Most residential pondless waterfalls and small ponds start in the low thousands and scale with size, stonework, and filtration. We provide a free on-site estimate so pricing matches your yard and design before work begins.',
    },
    {
      question: 'Do you maintain water features?',
      answer:
        'Yes. We offer seasonal opening and closing, cleaning, and ongoing maintenance to keep your pond or waterfall running cleanly through the Iowa seasons.',
    },
    {
      question: 'Can you add a water feature to an existing landscape?',
      answer:
        'Yes. We can add ponds or waterfalls to yards that are already established. We work around existing plants and hardscape.',
    },
    {
      question: 'What types of water features do you install?',
      answer:
        'We install koi ponds, pondless waterfalls, bubbling boulders, streams, and multi-tiered stone waterfalls. Each installation is custom designed for your property.',
    },
    {
      question: 'Will a pond or waterfall survive Iowa winters?',
      answer:
        'Yes when designed for freeze-thaw. We use cold-rated liners, removable pumps, and winterization plans so features shut down cleanly and reopen each spring without cracked edges or failed equipment.',
    },
    {
      question: 'What is a pondless waterfall?',
      answer:
        'A pondless waterfall recirculates water over stone into a hidden underground reservoir. You get the sound and look of a waterfall without an open pond. It is a popular low-maintenance option for smaller yards.',
    },
    {
      question: 'Do I need a permit for a pond or waterfall?',
      answer:
        'Typical backyard pondless waterfalls and small ponds rarely need a building permit. Electrical work for pumps and lighting should be done to code, and we call utility locates before excavating. Setbacks on small lots are worth checking. We review those details during the estimate rather than publishing a one-size county rule.',
    },
    {
      question: 'How long does a water feature last, and what maintenance does it need?',
      answer:
        'A well-built feature with a quality liner and an accessible pump is meant to last many seasons. Maintenance is seasonal: net leaves, keep filters clear, and winterize equipment before freeze-up. We offer opening and closing so you are not guessing about algae, pumps, or ice. Liners and pumps are wear items. We will tell you what to watch on your specific install.',
    },
    {
      question: 'How long does water feature installation take?',
      answer:
        'Most residential water features take several days to about two weeks depending on excavation, stonework, plumbing, and planting. We give a clear timeline during your free estimate.',
    },
  ],
  'hydroseeding': [
    {
      question: 'How long does it take for hydroseed to germinate?',
      answer: 'Under proper conditions, you will see germination within 7 to 14 days. Full establishment takes 4 to 6 weeks with regular watering.',
    },
    {
      question: 'Is hydroseeding better than sod?',
      answer: 'Hydroseeding is more affordable than sod and works well for large areas. It also establishes deeper root systems because the seed germinates naturally in the soil.',
    },
    {
      question: 'When is the best time to hydroseed in Iowa?',
      answer: 'Spring (April to June) and late summer (August to September) are the best times for hydroseeding in Iowa. Moderate temps and steady rain help the seed take.',
    },
  ],
  'snow-removal': [
    {
      question: 'Do you offer commercial snow removal in Cedar Falls?',
      answer:
        'Yes. A1 Property Services provides commercial snow removal for parking lots, entries, walkways, and related surfaces in Cedar Falls, Waterloo, and Black Hawk County. We focus on contracted commercial and multi-site property work.',
    },
    {
      question: 'What should a property manager send for a commercial snow quote?',
      answer:
        'Send the property address, site type, access notes (gates, dumpsters, loading areas), which surfaces must be clear by opening, and whether you want pre-treat or ice management. Photos of the lot layout help. We follow up with a seasonal contract quote.',
    },
    {
      question: 'How much does commercial snow removal cost?',
      answer:
        'Cost depends on lot size, surfaces included, trigger depth, ice management, and contract priority. We quote seasonal commercial contracts up front so pricing is clear before winter starts.',
    },
    {
      question: 'How do I sign up for commercial snow removal?',
      answer:
        'Call (319) 464-1889 or request a quote online. We set up commercial seasonal accounts and prioritize contracted properties when storms are forecast.',
    },
    {
      question: 'Do you use salt or de-icer?',
      answer:
        'Where the contract includes it, we apply salt and de-icing treatments to walkways, steps, and other surfaces to reduce ice buildup. Pre-treatment before predicted storms is available when scoped.',
    },
    {
      question: 'What happens if it snows overnight?',
      answer:
        'We begin clearing when accumulation reaches the contracted trigger, commonly 2 inches. Commercial routes prioritize opening windows for tenants, customers, and staff.',
    },
  ],
  'retaining-walls': [
    {
      question: 'Who designs and installs retaining walls in Cedar Falls?',
      answer:
        'A1 Property Services designs and installs retaining walls in Cedar Falls and Waterloo. We size the wall to your slope, specify drainage, and build block or stone on a compacted base rated for Iowa freeze-thaw.',
    },
    {
      question: 'How much does retaining wall installation cost?',
      answer:
        'Most residential retaining walls are quoted by height, length, materials, and site access: smaller garden walls cost less than tall engineered walls. We provide free on-site estimates so you get an accurate price before work begins.',
    },
    {
      question: 'Do I need a permit for a retaining wall?',
      answer:
        'Taller walls and walls near property lines may require a building permit and engineered plans. A common threshold in Cedar Falls is 4 feet, measured from the bottom of the footing to the top of the wall, but city rules can change, and neighboring towns are not identical. We review current local requirements during the on-site estimate and flag what the city will ask for. Confirm the height trigger with your city before construction.',
    },
    {
      question: 'What materials do you use for retaining walls?',
      answer:
        'We install segmental concrete block retaining walls as our standard. Natural stone is a premium option when you want a more organic face. We do not build timber, boulder, or poured-concrete walls.',
    },
    {
      question: 'How long does a retaining wall last, and what maintenance does it need?',
      answer:
        'A segmental block or natural stone wall with a compacted base, gravel backfill, and drain pipe is built to last decades. Maintenance is light: keep drain outlets clear, keep plants from growing through joints, and call us if a course ever shifts after a hard freeze. We can inspect a wall as part of a free on-site visit.',
    },
    {
      question: 'How long does retaining wall installation take?',
      answer:
        'Most residential retaining wall projects take several days to two weeks depending on wall length, height, and site conditions. We provide a clear timeline during your free estimate.',
    },
    {
      question: 'How do retaining walls handle Iowa freeze-thaw?',
      answer:
        'Segmental block walls flex through freeze-thaw without cracking because each block moves independently. Gravel backfill and drain pipe relieve hydrostatic pressure that causes failure.',
    },
    {
      question: 'What is the maximum height for a retaining wall?',
      answer:
        'Residential retaining walls typically range from 2 to 6 feet. A common Cedar Falls threshold is 4 feet for engineered plans and a permit, but confirm with your city: rules can change and neighboring towns are not identical. We design walls to the appropriate height and reinforcement for your site.',
    },
    {
      question: 'Do retaining walls add property value?',
      answer:
        'Yes. A well-built retaining wall adds usable yard space, prevents erosion, and improves curb appeal. Real estate agents in Cedar Falls, Waterloo, and Black Hawk County consider retaining walls a valuable feature.',
    },
    {
      question: 'Can a retaining wall fix my drainage problem?',
      answer:
        'Yes. Retaining walls with integrated drainage systems redirect water away from foundations and low spots. The gravel backfill and perforated pipe work together to manage water flow.',
    },
    {
      question: 'What is geogrid and do I need it?',
      answer:
        'Geogrid is a reinforcement layer that stabilizes the soil behind walls over 4 feet tall. It distributes the weight of the retained soil and prevents wall movement over time.',
    },
    {
      question: 'Can you match my retaining wall to my house?',
      answer:
        'Yes. Segmental block comes in multiple colors and textures including limestone, sandstone, and granite finishes. We can recommend options that complement your home exterior.',
    },
    {
      question: 'How close to the property line can I build a wall?',
      answer:
        'Setback requirements vary by city. In Cedar Falls, walls typically need to be set back from property lines. We handle all permitting and code compliance for your retaining wall project.',
    },
    {
      question: 'Do you offer warranties on retaining walls?',
      answer:
        'Yes. We stand behind our workmanship. Proper base preparation, drainage, and materials selection ensure your retaining wall performs for decades with minimal maintenance.',
    },
  ],
  'paver-patio': [
    {
      question: 'Do you build custom patios in Cedar Falls, IA?',
      answer:
        'Yes. A custom patio in Cedar Falls is designed around your yard, how you use the space, and Iowa freeze-thaw. We excavate, compact the base, set edge restraint, and install pavers so the patio stays level.',
    },
    {
      question: 'How much does a paver patio cost?',
      answer:
        'Paver patio cost depends on size, paver style, site prep, and add-ons like steps or seat walls. Many residential patios are quoted per square foot after a free on-site visit so pricing matches your yard and design.',
    },
    {
      question: 'How long does a paver patio last, and how do you maintain it?',
      answer:
        'A paver patio on a compacted base with edge restraint is built to last decades. Individual units can be reset or replaced if anything settles. Maintenance is light: keep polymeric joint sand topped up every few years, sweep debris, and avoid harsh de-icers. Sealing is optional for color and stain resistance.',
    },
    {
      question: 'Do I need a permit for a paver patio in Cedar Falls?',
      answer:
        'Most backyard paver patios do not require a building permit. Work that changes drainage toward a neighbor, ties into the right-of-way, or includes tall seat walls may. We flag anything that needs city review during the on-site estimate rather than guessing from photos. Confirm current rules with your city if your project is on a property line or includes a structure.',
    },
    {
      question: 'How long does paver patio installation take?',
      answer: 'Most residential paver patio projects take several days to two weeks depending on size, pattern complexity, and add-ons like seat walls or fire pits. We give you a clear timeline during your free estimate.',
    },
    {
      question: 'Will a paver patio hold up to Iowa winters?',
      answer: 'Yes, when built with a properly compacted base, edge restraint, and quality pavers. Our paver patio installation process is designed specifically for Iowa freeze-thaw cycles.',
    },
    {
      question: 'Can you match pavers to my existing hardscape?',
      answer: 'We work with major paver brands and can suggest colors and textures that go with your home, driveway, or existing hardscape.',
    },
    {
      question: 'What is the best paver pattern for my patio?',
      answer: 'Running bond is simple and clean for small spaces. Herringbone is stronger and ideal for high-traffic areas. Basket weave offers a classic look. We help you choose based on your space and style.',
    },
    {
      question: 'How deep does the base need to be for a paver patio?',
      answer: 'We excavate 8 to 10 inches for standard paver patios. The base consists of compacted crushed aggregate in lifts, then a sand screed layer for final leveling.',
    },
    {
      question: 'Can I add a fire pit or outdoor kitchen later?',
      answer: 'It is best to plan those additions during the initial design so the base and layout accommodate them. Retrofitting is possible but more expensive.',
    },
    {
      question: 'Do paver patios need to be sealed?',
      answer: 'Sealing is optional. It enhances color and provides some stain protection, but a well-installed paver patio performs fine without sealer. We can seal during installation or later.',
    },
    {
      question: 'How do you prevent weeds between pavers?',
      answer: 'Polymeric joint sand is swept into the joints and activated with water. It hardens to create a weed-resistant barrier while still allowing drainage and movement.',
    },
    {
      question: 'What is the difference between pavers and poured concrete?',
      answer: 'Pavers are individual units that flex through freeze-thaw without cracking. Concrete is monolithic and will crack over time in Iowa climate. Pavers are also easier to repair.',
    },
    {
      question: 'Can you install heated paver patios?',
      answer: 'Yes. Electric radiant heating systems can be installed beneath pavers to melt snow and ice. This is a premium add-on that extends patio usability through winter.',
    },
    {
      question: 'Do you offer curved or circular paver patios?',
      answer: 'Yes. Curved patios require more cutting and labor but create beautiful, organic shapes. We can design circular, oval, or freeform patios in any paver style.',
    },
  ],
  'paver-driveway': [
    {
      question: 'How much does a paver driveway cost?',
      answer:
        'Paver driveway cost depends on square footage, paver style, excavation depth, and site access. Most residential driveways are quoted per square foot after a free on-site visit so pricing matches your property and design.',
    },
    {
      question: 'Do I need a permit for a paver driveway in Cedar Falls?',
      answer:
        'Replacing a residential driveway in kind often does not need a building permit, but widening the drive, changing the street approach, or working in the right-of-way can. Cedar Falls and Waterloo both care how a driveway meets the sidewalk and curb. We flag that during the on-site estimate so you know what the city will ask for before construction starts.',
    },
    {
      question: 'How long does a paver driveway last, and what maintenance does it need?',
      answer:
        'With a vehicle-depth base, edge restraint, and interlocking pavers, a driveway is built to last decades. Maintenance is light: keep joint sand topped up, avoid aggressive de-icers and plow blades scraping the surface, and reset an individual paver if one ever settles. Sealing is optional for color and oil-stain resistance.',
    },
    {
      question: 'How long does paver driveway installation take?',
      answer:
        'Most residential paver driveway projects take one to three weeks depending on size, pattern complexity, and whether demolition of existing concrete or asphalt is required. We give you a clear timeline during your free estimate.',
    },
    {
      question: 'Will a paver driveway hold up to Iowa winters and vehicle traffic?',
      answer:
        'Yes. We build driveways with a deeper compacted base than patios, quality edge restraint, and interlocking patterns designed for freeze-thaw and daily vehicle loads.',
    },
    {
      question: 'What is the best paver pattern for a driveway?',
      answer:
        'Herringbone is our top recommendation for driveways because it interlocks under load and resists shifting. Running bond can work for light-use areas, but herringbone is stronger for cars and trucks.',
    },
    {
      question: 'How deep does the base need to be for a paver driveway?',
      answer:
        'We typically excavate 12 to 18 inches depending on soil conditions. Crushed aggregate is compacted in lifts, then a sand screed layer levels the surface before pavers go down.',
    },
    {
      question: 'Can you replace my cracked concrete or asphalt driveway with pavers?',
      answer:
        'Yes. We remove the existing surface, excavate and rebuild the base to driveway specs, then install pavers. You get a fresh driveway engineered for Iowa weather instead of patching a failing slab.',
    },
    {
      question: 'Do paver driveways need to be sealed?',
      answer:
        'Sealing is optional. It can enhance color and add stain resistance from oil or tire marks, but a well-installed paver driveway performs well without sealer. We can seal during installation or later.',
    },
    {
      question: 'How do you prevent weeds between driveway pavers?',
      answer:
        'Polymeric joint sand is swept into the joints and activated with water. It hardens into a weed-resistant barrier while still allowing drainage and slight movement.',
    },
    {
      question: 'What is the difference between a paver driveway and poured concrete?',
      answer:
        'Pavers are individual units that flex through freeze-thaw without cracking. Concrete is a single slab that tends to crack in Iowa climates and is harder to repair cleanly. Pavers can also be lifted and reset if utilities need access.',
    },
    {
      question: 'Can you match my driveway pavers to a patio or walkway?',
      answer:
        'Yes. We work with major paver brands and can coordinate colors, textures, and borders so your driveway, patio, and walks look like one hardscape system.',
    },
  ],
  'landscape-design': [
    {
      question: 'What does the landscape design process include?',
      answer: 'We start with a site consultation to understand your needs, sun exposure, drainage, and existing features. Then we create a scaled plan with plant selection, hardscape placement, and phased implementation options.',
    },
    {
      question: 'How much does landscape design cost?',
      answer: 'Design fees vary by project scope and property size. We provide a design fee quote during our initial consultation and typically credit a portion of the design fee toward installation if you choose us to build it.',
    },
    {
      question: 'Can I get just a design and install it myself?',
      answer: 'Yes. We provide design-only services if you prefer to install the work yourself. You receive a detailed plan with plant list, hardscape specifications, and installation guidelines.',
    },
    {
      question: 'How long does the design process take?',
      answer: 'Most residential landscape designs take 1 to 2 weeks from initial consultation to final plan, depending on complexity and property size.',
    },
  ],
  'drainage': [
    {
      question: 'How do I know if I need drainage work?',
      answer: 'Common signs include standing water after rain, soggy areas that never dry out, water in the basement, soil erosion, and grass dying in low spots. We offer free on-site assessments to diagnose drainage problems.',
    },
    {
      question: 'How much does a French drain cost?',
      answer:
        'French drain costs depend on length, depth, soil conditions, and whether downspout connections are included. For Cedar Falls budget ranges, see our yard drainage cost guide. We provide free estimates after evaluating your property.',
    },
    {
      question: 'Will drainage work fix my wet basement?',
      answer: 'Surface drainage solutions like grading, French drains, and downspout extensions can significantly reduce basement moisture by redirecting water away from your foundation. For severe issues, we recommend consulting a foundation specialist as well.',
    },
    {
      question: 'How long does drainage installation take?',
      answer: 'Most residential drainage projects are completed in 1 to 3 days. French drain installation typically takes one day, while full yard regrading may take 2 to 3 days.',
    },
    {
      question: 'What is the difference between a French drain and a catch basin?',
      answer: 'A French drain collects subsurface water through a perforated pipe in a gravel trench. A catch basin collects surface water at a low point through a grate. They are often used together.',
    },
    {
      question: 'Will a French drain work in Iowa clay soil?',
      answer: 'Yes. French drains are very effective in clay soil because the gravel trench creates a preferential path for water that clay cannot provide. Filter fabric prevents clay from clogging the pipe.',
    },
    {
      question: 'How deep should a French drain be?',
      answer: 'Most residential French drains are 18 to 36 inches deep. The depth depends on the water source, frost line, and drainage outlet location. We size every drain for your specific conditions.',
    },
    {
      question: 'Do downspout extensions really help?',
      answer: 'Yes. Extending downspouts 5 to 10 feet from the foundation is one of the most cost-effective drainage fixes. It prevents roof water from saturating the soil next to your basement walls.',
    },
    {
      question: 'Can regrading fix my drainage without underground pipes?',
      answer: 'Often, yes. Reshaping the yard surface to create proper slope away from the house solves many drainage problems without trenching or French drains.',
    },
    {
      question: 'How do I maintain my French drain system?',
      answer: 'Keep the outlet clear of debris and vegetation. Check for blockages annually. Flush the pipe every 3-5 years to remove sediment. Ensure the inlet grates are clean.',
    },
    {
      question: 'Will drainage work damage my existing landscaping?',
      answer: 'We minimize disturbance by planning trench routes carefully. After installation, we restore all disturbed areas with sod, seed, or mulch so your yard looks better than before.',
    },
  ],
  'excavation': [
    {
      question: 'What size equipment do you use for residential excavation?',
      answer: 'We use skid steers and mini excavators that fit through standard residential gates and work in tight spaces. For larger commercial projects, we can bring in full-size equipment.',
    },
    {
      question: 'Do you handle utility locating before excavation?',
      answer: 'Yes. We coordinate with Iowa One Call (811) to locate buried utilities before any excavation work begins, ensuring safety and compliance.',
    },
    {
      question: 'How much does excavation cost?',
      answer: 'Excavation costs vary by scope, access, and material type. We provide free on-site estimates after evaluating your project requirements.',
    },
  ],
  'sod-installation': [
    {
      question: 'How much does sod installation cost?',
      answer: 'Sod costs vary by turf type, square footage, and soil preparation needed. We provide free estimates with a detailed breakdown of materials and labor.',
    },
    {
      question: 'How long does it take for sod to root?',
      answer: 'Sod typically roots within 2 to 3 weeks with proper watering. We provide a detailed care schedule for the critical establishment period.',
    },
    {
      question: 'When is the best time to lay sod in Iowa?',
      answer: 'Spring (April to June) and early fall (September to October) are the best times for sod installation in Iowa. Cool-season grasses establish best during these moderate-temperature periods.',
    },
    {
      question: 'Can I lay sod on an existing lawn?',
      answer: 'No, existing grass and vegetation should be removed and the soil prepared before laying new sod for proper root establishment and drainage.',
    },
  ],
  'mulching': [
    {
      question: 'How much mulch do I need for my beds?',
      answer: 'A 2-3 inch layer is ideal for most landscape beds. We calculate cubic yardage based on your bed square footage and can provide exact quantities during our estimate.',
    },
    {
      question: 'How often should mulch be replaced?',
      answer: 'Annual mulching is recommended to maintain appearance and weed suppression. Shredded hardwood mulch typically lasts one season before it starts breaking down and fading.',
    },
    {
      question: 'What type of mulch is best for Iowa landscapes?',
      answer: 'Shredded hardwood mulch is the most popular choice for Iowa landscapes because it stays in place better than bark nuggets, decomposes slowly, and enriches the soil as it breaks down.',
    },
  ],
  'rock-landscaping': [
    {
      question: 'Is rock landscaping more expensive than mulch?',
      answer: 'Rock landscaping has a higher upfront cost than mulching, but it is a one-time installation that requires no annual replacement, making it more cost-effective over time.',
    },
    {
      question: 'Do you install weed barrier under rock?',
      answer: 'Yes. We always install landscape fabric under rock landscaping to prevent weeds from growing through while allowing water to drain into the soil.',
    },
    {
      question: 'What types of rock do you offer?',
      answer: 'We offer river rock, pea gravel, crushed granite, flagstone, and decorative boulders. Rock selection depends on your landscape style and the specific application.',
    },
  ],
  'tree-planting': [
    {
      question: 'What trees grow best?',
      answer: 'Native Iowa trees like oaks, maples, hackberry, and serviceberry perform well in Black Hawk County soil. We also recommend disease-resistant elm and linden varieties for longevity.',
    },
    {
      question: 'How far from my house should I plant a tree?',
      answer: 'Small ornamental trees (15-25 ft mature height) can be planted 10-15 ft from structures. Large shade trees need 20-30 ft of clearance from foundations, driveways, and utility lines.',
    },
    {
      question: 'Do you guarantee your tree planting?',
      answer: 'We stand behind our planting work and provide care instructions to help your new trees establish. Specific guarantees depend on species and planting season.',
    },
  ],
  'shrub-installation': [
    {
      question: 'What shrubs are best for foundation plantings?',
      answer: 'Dwarf varieties of boxwood, yew, hydrangea, and ninebark are excellent choices for Iowa foundation plantings. We select shrubs that stay compact and provide year-round interest.',
    },
    {
      question: 'How far apart should shrubs be planted?',
      answer: 'Spacing depends on the mature width of the shrub variety. We space plants to allow for mature growth without overcrowding, typically at half the mature width for hedge plantings.',
    },
    {
      question: 'When is the best time to plant shrubs in Iowa?',
      answer: 'Spring (April to May) and early fall (September to October) provide the best conditions for shrub establishment in Iowa, with moderate temperatures and adequate rainfall.',
    },
  ],
  'commercial-landscaping': [
    {
      question: 'Do you offer commercial snow removal contracts?',
      answer: 'Yes. We provide seasonal commercial snow removal contracts with priority service, pre-treatment, and early morning clearing for parking lots, walkways, and entry areas.',
    },
    {
      question: 'How do you handle commercial billing?',
      answer: 'We provide monthly invoices for recurring maintenance and individual project invoices for one-time work. We can also set up seasonal contracts for snow removal and spring cleanup.',
    },
    {
      question: 'What size commercial properties do you serve?',
      answer: 'We serve properties of all sizes, from small retail centers and office parks to large HOA communities and industrial facilities across Cedar Falls, Waterloo, and Black Hawk County.',
    },
  ],
  'residential-landscaping': [
    {
      question: 'What is included in a full residential landscape installation?',
      answer: 'Full residential landscape installation includes design, grading, planting, hardscape, and mulching. We customize each project to your property and budget.',
    },
    {
      question: 'Do you offer maintenance plans for residential properties?',
      answer: 'Yes. We offer weekly and biweekly maintenance plans that include mowing, edging, pruning, weeding, and seasonal cleanup. Plans are customized to your property size and needs.',
    },
    {
      question: 'How do I get started with residential landscaping?',
      answer: 'Call or request a free on-site estimate. We walk the property, talk through the job, and send a written quote with timeline and pricing.',
    },
  ],
  'grading': [
    {
      question: 'How do I know if my yard needs grading?',
      answer: 'Signs your yard needs grading include water pooling after rain, water seeping into the basement, erosion gullies in the yard, and uneven or bumpy lawn surfaces.',
    },
    {
      question: 'How much does yard grading cost?',
      answer: 'Grading costs depend on property size, amount of fill or cut needed, and access for equipment. We provide free on-site estimates.',
    },
    {
      question: 'Can grading fix a bumpy lawn?',
      answer: 'Yes. Lawn leveling and grading smooth out bumpy surfaces by filling low spots and cutting down high areas, creating a level surface for mowing and use.',
    },
  ],
  'outdoor-living': [
    {
      question: 'How much does an outdoor kitchen cost?',
      answer: 'Outdoor kitchen costs vary widely based on size, appliances, countertop materials, and whether a roof or pergola is included. We design to your budget and provide detailed quotes.',
    },
    {
      question: 'Do you build fire pits?',
      answer: 'Yes. We build custom fire pits in natural stone, paver block, or steel ring styles. Gas fire pits with remote control operation are also available.',
    },
    {
      question: 'Can you add a patio to an existing yard?',
      answer: 'Yes. We can install patios in established yards, working around existing trees, plantings, and hardscape. Access for equipment will determine the approach.',
    },
    {
      question: 'How long does it take to build an outdoor living space?',
      answer: 'Timeline depends on scope. A simple fire pit patio might take 1-2 weeks. A full outdoor kitchen with patio, pergola, and lighting can take 3-6 weeks depending on complexity.',
    },
    {
      question: 'What is the best material for an outdoor kitchen countertop?',
      answer: 'Granite and quartzite are the most durable choices for Iowa outdoor kitchens. They handle freeze-thaw without cracking and resist staining from grease and wine.',
    },
    {
      question: 'Do outdoor kitchens need to be covered?',
      answer: 'A pergola or roof structure extends the usability of your outdoor kitchen by providing shade and weather protection. It also protects appliances from direct sun and debris.',
    },
    {
      question: 'Can I use my outdoor kitchen in the spring and fall?',
      answer: 'Yes. Fire pits, patio heaters, and overhead infrared heaters extend your outdoor living season from early spring through late fall in Cedar Falls, Waterloo, and Black Hawk County.',
    },
    {
      question: 'What appliances work best in outdoor kitchens?',
      answer: 'Stainless steel appliances designed for outdoor use hold up best. Built-in grills, side burners, refrigerator drawers, and pizza ovens are the most popular choices.',
    },
    {
      question: 'How do you install a gas line for a fire pit or grill?',
      answer: 'A licensed professional runs a natural gas or propane line from your existing supply to the appliance location. All connections are tested for leaks before backfilling.',
    },
    {
      question: 'Can I add lighting to my outdoor living space?',
      answer: 'Yes. Low-voltage LED lighting is a standard addition to every outdoor living project. Path lights, uplighting, string lights, and step lights add light after dark and make steps easier to see.',
    },
    {
      question: 'Do you build pergolas and covered structures?',
      answer: 'Yes. We build custom pergolas, pavilions, and covered patios that match your home architecture. Treated wood, cedar, and aluminum are available options.',
    },
  ],
}

export type Material = {
  name: string
  pros: string[]
  cons: string[]
  maintenance: string
  durability: string
  recommended?: boolean
}

export type ComparisonSectionMeta = {
  heading: string
  intro: string
}

export const defaultComparisonMeta: ComparisonSectionMeta = {
  heading: 'Materials We Use',
  intro: 'We use quality materials rated for Iowa weather. Here is how they compare.',
}

export const serviceComparisonMeta: Record<string, ComparisonSectionMeta> = {
  'tree-service': {
    heading: 'Methods We Use',
    intro: 'Every tree job is different. We choose the safest and most efficient approach based on tree size, condition, location, and property access.',
  },
  'snow-removal': {
    heading: 'Methods We Use',
    intro: 'We match snow and ice removal methods to your property layout, surface types, and storm conditions.',
  },
  'grading': {
    heading: 'Methods We Use',
    intro: 'We select grading techniques based on your site conditions, drainage needs, and what comes next on the property.',
  },
  'landscape-design': {
    heading: 'Design Options We Offer',
    intro: 'Choose the level of design detail that fits your project scope, budget, and timeline.',
  },
  'residential-landscaping': {
    heading: 'Service Options',
    intro: 'We can handle the whole job at once or break it into phases, depending on what works for your budget and timeline.',
  },
  'commercial-landscaping': {
    heading: 'Service Options',
    intro: 'Commercial properties need different combinations of maintenance, hardscape, and seasonal work. Here is how our options compare.',
  },
  'tree-planting': {
    heading: 'Planting Methods We Use',
    intro: 'The right planting method depends on tree size, species, season, and how quickly you want results.',
  },
  'shrub-installation': {
    heading: 'Plant Types We Use',
    intro: 'We select shrubs based on your goals and Iowa growing conditions. Here is how common options compare.',
  },
  'excavation': {
    heading: 'Materials We Use',
    intro: 'We use quality fill, aggregate, and haul-off methods suited to Iowa soil and freeze-thaw. Here is how they compare.',
  },
}

export type Equipment = {
  name: string
  items: string[]
}

export const serviceEquipment: Record<string, Equipment[]> = {
  'excavation': [
    {
      name: 'Skid Steer Loader',
      items: [
        'Compact size fits through standard gates for backyard access',
        'Multiple attachment options for grading, digging, and material handling',
        'Ideal for medium-scale residential grading and excavation',
      ],
    },
    {
      name: 'Mini Excavator',
      items: [
        'Excellent for trenching and digging in tight spaces',
        'Zero-tail-swing models work close to structures',
        'Interchangeable buckets for different trench widths',
      ],
    },
    {
      name: 'Compact Track Loader',
      items: [
        'Low ground pressure minimizes lawn damage',
        'High lifting capacity for heavy material handling',
        'Rubber tracks provide traction on slopes and soft ground',
      ],
    },
    {
      name: 'Dump Trailer & Hauling Equipment',
      items: [
        'Efficient removal of excavated material and debris',
        'Hauls gravel, soil, and aggregate for base preparation',
        'Keeps job sites clean and organized throughout the project',
      ],
    },
  ],
}

export const serviceMaterials: Record<string, Material[]> = {
  'retaining-walls': [
    {
      name: 'Segmental Concrete Block',
      recommended: true,
      pros: [
        'Engineered for soil retention with interlocking design',
        'Flexible through freeze-thaw without cracking',
        'Range of colors, textures, and sizes available',
        'Faster installation than poured concrete or natural stone',
      ],
      cons: [
        'Visible seams between blocks on finished face',
        'Limited height without geogrid reinforcement',
        'Can shift if base preparation is inadequate',
      ],
      maintenance: 'Annual inspection for shifted blocks or bulging. Re-level individual blocks as needed. Keep drainage outlets clear of debris.',
      durability: '50+ years with proper base and drainage. Individual blocks can be replaced if damaged.',
    },
    {
      name: 'Natural Stone (Premium)',
      pros: [
        'Unique, timeless appearance no two walls look alike',
        'Blends naturally with Iowa landscape',
        'Extremely durable and weather-resistant',
        'Adds significant property value',
      ],
      cons: [
        'Higher material and labor cost',
        'Installation takes longer due to custom fitting',
        'Heavier, requires more foundation support',
        'Limited color and size consistency',
      ],
      maintenance: 'Minimal. Inspect annually for loose stones. Re-point mortar joints if used. Keep vegetation from growing between stones.',
      durability: '100+ years. Natural stone is the most durable retaining wall material available.',
    },
  ],
  'paver-patio': [
    {
      name: 'Concrete Pavers',
      recommended: true,
      pros: [
        'Wide range of colors, shapes, and patterns available',
        'Individual pavers can be replaced if damaged',
        'Flexible installation handles freeze-thaw well',
        'Lower cost than natural stone',
      ],
      cons: [
        'Joint sand needs occasional reapplication',
        'Weed growth possible between joints over time',
        'Color can fade in direct sun over many years',
        'Requires proper base to prevent settling',
      ],
      maintenance: 'Reapply polymeric joint sand every 2-3 years. Power wash and seal every 3-5 years if desired. Reset any settled pavers promptly.',
      durability: '25-50 years with proper base installation. Individual paver replacement extends overall life indefinitely.',
    },
    {
      name: 'Natural Stone (Flagstone/Bluestone)',
      pros: [
        'Unique, high-end appearance',
        'No two patios look the same',
        'Very durable and long-lasting',
        'Premium option for luxury landscapes',
      ],
      cons: [
        'Higher cost than concrete pavers',
        'More labor-intensive installation',
        'Thickness variation makes level surface harder to achieve',
        'Limited pattern options due to irregular shapes',
      ],
      maintenance: 'Sweep joints and refill with sand or stone dust as needed. Seal every 3-5 years. Reset individual stones if they settle unevenly.',
      durability: '50+ years. Natural stone is extremely durable and develops an attractive patina with age.',
    },
    {
      name: 'Clay Brick Pavers',
      pros: [
        'Classic, timeless appearance that complements brick homes',
        'Fired clay holds color longer than concrete in Iowa sun',
        'Excellent freeze-thaw resistance when properly installed',
        'Recycled brick options available for character patios',
      ],
      cons: [
        'Higher cost than standard concrete pavers',
        'Limited size and pattern options compared to concrete',
        'Mortar-set installations are harder to repair than sand-set',
        'Can chip if struck by heavy objects',
      ],
      maintenance: 'Sweep joints and refill sand or mortar as needed. Power wash annually. Reset any settled pavers. Seal every 3-5 years if mortar-set.',
      durability: '50+ years. Fired clay is extremely durable and weathers gracefully in Iowa climates.',
    },
    {
      name: 'Stamped Concrete',
      pros: [
        'Lower cost than pavers or natural stone for large areas',
        'Continuous surface with no joints for weeds to exploit',
        'Wide range of stamp patterns and integral colors',
        'Can mimic stone, brick, or slate at a fraction of the cost',
      ],
      cons: [
        'Cracks are difficult to repair invisibly',
        'Surface can become slippery when wet or icy',
        'Color hardener can fade unevenly over time',
        'Entire slab must be replaced if severely damaged',
      ],
      maintenance: 'Seal every 2-3 years to protect color and surface. Clean stains promptly. Fill hairline cracks before water freezes in them. Avoid de-icing salts on the surface.',
      durability: '20-30 years in Iowa. Proper control joints and sealing extend life; cracking is the primary long-term concern.',
    },
  ],
  'paver-driveway': [
    {
      name: 'Concrete Pavers',
      recommended: true,
      pros: [
        'Wide range of colors, shapes, and interlocking patterns',
        'Individual pavers can be replaced if damaged or stained',
        'Flexible system handles freeze-thaw and vehicle loads well',
        'Lower cost than natural stone for full driveways',
      ],
      cons: [
        'Joint sand needs occasional reapplication',
        'Requires a deep, well-compacted base for vehicles',
        'Color can fade in direct sun over many years',
        'Oil stains should be cleaned promptly',
      ],
      maintenance: 'Reapply polymeric joint sand every 2-3 years. Power wash annually. Seal every 3-5 years if desired for stain resistance. Reset any settled pavers promptly.',
      durability: '25-50+ years with proper driveway-depth base. Individual paver replacement extends overall life indefinitely.',
    },
    {
      name: 'Clay Brick Pavers',
      pros: [
        'Classic look that complements brick homes',
        'Fired clay holds color longer than concrete in Iowa sun',
        'Excellent freeze-thaw resistance when properly installed',
        'Strong interlocking options for driveway traffic',
      ],
      cons: [
        'Higher cost than standard concrete pavers',
        'Limited size and pattern options compared to concrete',
        'Can chip if struck by heavy objects or plow blades',
        'Requires the same deep base prep as concrete pavers',
      ],
      maintenance: 'Sweep joints and refill sand as needed. Power wash annually. Reset any settled pavers. Seal every 3-5 years if desired.',
      durability: '50+ years. Fired clay is extremely durable and weathers gracefully in Iowa climates.',
    },
    {
      name: 'Asphalt',
      pros: [
        'Lower upfront cost for large driveways',
        'Fast installation with minimal curing wait',
        'Smooth continuous surface for plowing and driving',
        'Easy to patch small cracks in the short term',
      ],
      cons: [
        'Softens in summer heat and cracks in winter cold',
        'Needs resealing every few years to slow deterioration',
        'Limited decorative options compared to pavers',
        'Full replacement is usually required once failure advances',
      ],
      maintenance: 'Seal every 2-3 years. Fill cracks promptly. Avoid heavy point loads in hot weather. Plan for full overlay or replacement as the surface ages.',
      durability: '15-25 years in Iowa with regular sealing. Freeze-thaw and UV exposure shorten life without maintenance.',
    },
    {
      name: 'Poured Concrete',
      pros: [
        'Lower cost than pavers for many residential driveways',
        'Smooth continuous surface with no joints for weeds',
        'Can be stamped or colored for a decorative finish',
        'Familiar look that matches many neighborhood streets',
      ],
      cons: [
        'Cracks are difficult to repair invisibly',
        'Monolithic slabs heave and crack in Iowa freeze-thaw',
        'Entire sections often need replacement when damaged',
        'De-icing salts can damage the surface over time',
      ],
      maintenance: 'Seal every 2-3 years. Fill control joints and cracks before freeze season. Avoid aggressive de-icers. Monitor for heaving each spring.',
      durability: '20-30 years in Iowa. Proper joints and sealing help, but cracking remains the primary long-term concern.',
    },
  ],
  'ponds-water-features': [
    {
      name: 'EPDM Rubber Liner',
      recommended: true,
      pros: [
        'Flexible and durable in freeze-thaw conditions',
        'Creates natural-looking pond shapes',
        'Repairable if punctured',
        'Long lifespan with proper underlayment',
      ],
      cons: [
        'Visible edges need rockwork to conceal',
        'Heavy when wet, requires care during installation',
        'Can be punctured by sharp rocks without proper underlayment',
        'UV exposure can degrade over time without coverage',
      ],
      maintenance: 'Inspect liner annually for punctures at spring startup. Clean debris from waterfall and skimmer. Check pump and filter monthly during operating season.',
      durability: '20-30 years with proper installation and UV protection from rockwork.',
    },
    {
      name: 'Pre-formed Fiberglass Basin',
      pros: [
        'Rigid, pre-shaped for consistent installation',
        'Drop-in installation is simpler than liner systems',
        'Smooth surface resists algae buildup',
        'Good for smaller, self-contained water features',
      ],
      cons: [
        'Limited to pre-formed shapes and sizes',
        'Can crack in severe freeze-thaw without proper winterization',
        'Less natural appearance than lined ponds',
        'More expensive than liner for custom shapes',
      ],
      maintenance: 'Clean basin surface annually. Check pump and filtration. Drain and winterize before first hard freeze to prevent cracking.',
      durability: '15-25 years. Fiberglass can become brittle with UV exposure and freeze-thaw cycling.',
    },
    {
      name: 'Reinforced Concrete Pond Shell',
      pros: [
        'Permanent, rigid structure that will not shift or tear',
        'Ideal for formal ponds and raised water features',
        'Can be shaped to any size during construction',
        'Supports heavy rockwork and waterfall features',
      ],
      cons: [
        'Cracks possible during Iowa freeze-thaw without proper design',
        'Higher upfront cost and longer installation time',
        'Repairs require patching and re-sealing',
        'Less natural appearance without rock veneer',
      ],
      maintenance: 'Inspect for cracks each spring. Seal interior surface every 3-5 years. Maintain water level through winter or drain completely. Service pump and filtration on schedule.',
      durability: '40-60 years with proper reinforcement, drainage, and winterization.',
    },
    {
      name: 'RPE (Reinforced Polyethylene) Liner',
      pros: [
        'Stronger and more puncture-resistant than standard EPDM',
        'Lightweight and easier to handle on site than rubber liner',
        'Good for larger ponds and commercial water features',
        'UV-resistant formulations available for exposed edges',
      ],
      cons: [
        'Less flexible than EPDM for tight curves and custom shapes',
        'Higher material cost than standard rubber liner',
        'Seams require heat-welding for best results',
        'Still needs rockwork to conceal edges for natural look',
      ],
      maintenance: 'Same as EPDM liner systems. Inspect seams and edges annually. Keep rockwork in place to protect from UV. Check pump intake and skimmer monthly during season.',
      durability: '25-40 years with proper underlayment, seam welding, and UV protection from rock coverage.',
    },
  ],
  'landscape-installation': [
    {
      name: 'Hardwood Mulch',
      pros: [
        'Rich color and natural appearance',
        'Adds organic matter to soil as it decomposes',
        'Holds moisture and suppresses weeds effectively',
        'Affordable and widely available in Cedar Falls, Waterloo, and Black Hawk County',
      ],
      cons: [
        'Needs annual refresh as it breaks down',
        'Color fades over the growing season',
        'Can float or wash away in heavy rain',
        'May attract termites if piled against foundation',
      ],
      maintenance: 'Refresh annually in spring. Maintain 2-3 inch depth. Keep pulled back from plant stems and tree trunks. Fluff with rake to restore appearance.',
      durability: 'One growing season. Annual replacement is standard for best appearance and weed suppression.',
    },
    {
      name: 'River Rock / Decorative Stone',
      pros: [
        'Low-maintenance permanent ground cover',
        'No annual replacement needed',
        'Drains well and prevents soil erosion',
        'Handles Iowa weather without degrading',
      ],
      cons: [
        'Higher upfront material cost',
        'Difficult to remove once installed',
        'Can migrate into lawn areas over time',
        'Does not add organic matter to soil',
      ],
      maintenance: 'Rake or blow debris off surface annually. Top up thin areas every 3-5 years. Remove any weeds that establish in joints.',
      durability: 'Permanent. Rock does not decompose and retains its appearance indefinitely.',
    },
    {
      name: 'Pine Bark Nuggets',
      pros: [
        'Lightweight and easy to spread in large beds',
        'Natural reddish-brown color complements evergreens',
        'Decomposes slowly, lasting 2-3 years between refreshes',
        'Good choice for sloped beds where heavier mulch slides',
      ],
      cons: [
        'Floats and washes away more easily than shredded hardwood',
        'Large nuggets allow more light through for weed germination',
        'Can blow out of beds in windy conditions',
        'Less moisture retention than fine shredded mulch',
      ],
      maintenance: 'Top up every 2-3 years to maintain 2-3 inch depth. Fluff with rake in spring. Keep pulled back from foundations and plant stems. Replace entirely if nuggets break down to fines.',
      durability: '2-3 years between full refreshes. Nuggets break down slower than shredded hardwood but still need periodic top-ups.',
    },
    {
      name: 'Premium Planting Mix / Topsoil',
      pros: [
        'Improves heavy Iowa clay for new plantings',
        'Blended with compost for immediate nutrient availability',
        'Essential base layer under sod, seed, and garden beds',
        'Supports healthy root development from day one',
      ],
      cons: [
        'Quality varies significantly by supplier',
        'Can introduce weed seeds if not properly screened',
        'Needs incorporation into existing soil, not just top-dressing',
        'Settles over first season, requiring additional fill in low spots',
      ],
      maintenance: 'Amend annually with compost in garden beds. Top-dress thin areas after settling. Test soil pH every 2-3 years. Maintain mulch layer over planted areas.',
      durability: 'Permanent soil improvement when properly incorporated. Annual compost top-dressing maintains fertility long-term.',
    },
  ],
  'drainage': [
    {
      name: 'Perforated PVC Pipe (French Drain)',
      recommended: true,
      pros: [
        'Proven effective for subsurface water collection',
        'Durable and resists crushing in trenches',
        'Smooth interior allows good water flow',
        'Works well with gravel backfill system',
      ],
      cons: [
        'Requires proper slope for gravity flow',
        'Can clog over time without filter fabric wrapping',
        'Installation requires trenching and restoration',
        'Not effective for surface water alone',
      ],
      maintenance: 'Inspect outlet regularly for blockages. Every 3-5 years, flush the pipe to remove sediment buildup. Ensure outlet is clear of debris and vegetation.',
      durability: '50+ years when installed with proper filter fabric and gravel. PVC does not corrode or degrade underground.',
    },
    {
      name: 'Catch Basins & Channel Drains',
      pros: [
        'Collect surface water at low points effectively',
        'Removable grate allows easy cleaning',
        'Can connect to underground pipe network',
        'Prevents standing water in high-traffic areas',
      ],
      cons: [
        'Grates can collect leaves and debris',
        'Requires regular cleaning to stay effective',
        'Basin can settle if base preparation is inadequate',
        'More visible than French drain installations',
      ],
      maintenance: 'Clean grates and remove debris monthly during growing season. Flush basin and outlet pipe annually. Replace damaged grates promptly.',
      durability: '20-30 years. Cast iron or polymer grates may need replacement if damaged by vehicles or heavy equipment.',
    },
    {
      name: 'Corrugated HDPE Drain Pipe',
      pros: [
        'Flexible and easier to route around obstacles than rigid PVC',
        'Lightweight for faster trench installation',
        'Perforated options available for subsurface collection',
        'Cost-effective for long drainage runs',
      ],
      cons: [
        'Corrugated interior can trap sediment more than smooth PVC',
        'Requires careful backfill to prevent crushing',
        'Less rigid, can sag if not properly bedded in gravel',
        'Connections need secure couplings to prevent separation',
      ],
      maintenance: 'Flush outlet annually to clear sediment. Inspect for root intrusion every 3-5 years. Keep outlet clear of debris and vegetation. Check for bellies or sags after heavy settling.',
      durability: '50+ years underground when installed with proper gravel bedding and filter fabric.',
    },
    {
      name: 'Decorative Dry Creek Bed Stone',
      pros: [
        'Handles surface runoff while adding visual interest',
        'No underground pipe to clog or maintain',
        'Natural appearance that fits Iowa landscapes',
        'Combines drainage function with landscape design',
      ],
      cons: [
        'Not effective for heavy subsurface water problems alone',
        'Weeds can establish between stones without fabric underlayment',
        'Requires periodic stone redistribution after heavy rain',
        'Higher material cost than buried pipe solutions',
      ],
      maintenance: 'Rake stones back into channel after storms. Remove leaves and debris seasonally. Pull weeds from joints. Top up displaced stone every 2-3 years.',
      durability: 'Permanent. Stone does not degrade; occasional top-ups maintain channel depth and appearance.',
    },
  ],
  'outdoor-living': [
    {
      name: 'Concrete Pavers',
      recommended: true,
      pros: [
        'Durable surface for high-traffic entertaining areas',
        'Wide range of styles to match any design',
        'Individual pavers replaceable if damaged',
        'Good slip resistance for pool and fire pit areas',
      ],
      cons: [
        'Joint sand can wash out over time',
        'Weed growth possible in joints without proper sealing',
        'Requires solid base to prevent settling under heavy use',
        'Can get hot in direct summer sun',
      ],
      maintenance: 'Re-seal patio surface every 3-5 years. Reapply joint sand as needed. Clean grill grease and food stains promptly. Inspect base annually for settling.',
      durability: '25-50 years with proper base. Outdoor kitchens and fire features may need component replacement sooner.',
    },
    {
      name: 'Natural Stone',
      pros: [
        'Premium look that complements outdoor kitchens and fire pits',
        'Naturally slip-resistant surface',
        'Stays cool underfoot compared to pavers in summer',
        'Extremely durable and long-lasting',
      ],
      cons: [
        'Higher material and installation cost',
        'Limited color consistency between batches',
        'Heavy, requires reinforced base for some applications',
        'Sealing recommended for stain resistance near cooking areas',
      ],
      maintenance: 'Seal annually for stain protection near cooking and dining areas. Clean with stone-safe cleaner. Re-level individual stones if settling occurs.',
      durability: '50+ years. Natural stone patios and outdoor kitchens offer the longest service life of any outdoor living material.',
    },
    {
      name: 'Stamped Concrete Patio',
      pros: [
        'Cost-effective for large entertaining areas and fire pit surrounds',
        'Continuous surface with no paver joints to weed or wash out',
        'Stamp patterns mimic stone, slate, or brick',
        'Good base for outdoor kitchen appliances and seating walls',
      ],
      cons: [
        'Can crack during Iowa freeze-thaw cycles',
        'Repairs are visible and difficult to match',
        'Surface gets hot in direct summer sun',
        'Can be slippery when wet without broom finish',
      ],
      maintenance: 'Seal every 2-3 years. Clean grill grease and food stains promptly. Fill hairline cracks before winter. Avoid rock salt on the surface in winter.',
      durability: '20-30 years with proper control joints, base, and sealing. Cracking is the main long-term concern.',
    },
    {
      name: 'Treated Cedar / Composite Decking',
      pros: [
        'Elevated surface for sloped yards and multi-level designs',
        'Composite options resist rot, splintering, and insect damage',
        'Cedar weathers naturally and complements Iowa landscapes',
        'Ideal for pergola platforms and raised outdoor rooms',
      ],
      cons: [
        'Higher cost per square foot than ground-level pavers',
        'Composite can get hot in direct sun',
        'Requires structural framing and periodic inspection',
        'Cedar needs staining or sealing every 2-3 years',
      ],
      maintenance: 'Inspect framing and fasteners annually. Clean surface with mild detergent. Stain or seal cedar every 2-3 years. Clear debris from gaps between boards.',
      durability: '25-40 years for composite; 15-25 years for treated cedar with regular sealing.',
    },
  ],
  'landscape-design': [
    {
      name: 'Concept Plan',
      pros: [
        'Quick turnaround to visualize the big picture',
        'Affordable starting point for design',
        'Easy to revise before committing to detailed plans',
        'Helps with budget planning and material estimates',
      ],
      cons: [
        'Not detailed enough for construction',
        'Plant selections are general, not specific varieties',
        'May not account for precise grading and drainage',
        'Requires a detailed plan for actual installation',
      ],
      maintenance: 'Use as a reference during installation. Update the concept as decisions evolve during the project. Keep for future renovation planning.',
      durability: 'The concept plan is a design tool, not a built structure. Keep the digital file for future reference and modifications.',
    },
    {
      name: 'Detailed Construction Plan',
      pros: [
        'Scaled, measured layout for accurate installation',
        'Specific plant varieties, sizes, and spacing',
        'Hardscape dimensions, materials, and installation details',
        'Grading and drainage plan included',
      ],
      cons: [
        'Takes more time to prepare than a concept plan',
        'Higher design fee for detailed work',
        'Less flexible to change during installation',
        'Requires contractor to follow specifications closely',
      ],
      maintenance: 'Keep the plan on file for future phases. Use it for permit applications. Reference it when adding plantings or structures later.',
      durability: 'The detailed plan serves as the permanent record of your landscape. Keep both digital and printed copies.',
    },
    {
      name: '3D Visualization Package',
      pros: [
        'See your landscape before any work begins',
        'Helps visualize plant maturity, hardscape, and lighting',
        'Easier to share with family and make design decisions',
        'Reduces costly changes during installation',
      ],
      cons: [
        'Adds time and cost to the design phase',
        'Renderings are approximations, not exact photos',
        'Plant sizes in renders may not match first-year installation',
        'Not a substitute for detailed construction documents',
      ],
      maintenance: 'Save digital files for future reference. Update renders when making major landscape changes. Share with contractors during installation for alignment.',
      durability: 'Digital files remain useful for years. Update when property conditions or preferences change significantly.',
    },
    {
      name: 'Planting Plan (Softscape Only)',
      pros: [
        'Focused on trees, shrubs, and perennials for existing beds',
        'Specific varieties selected for Iowa hardiness zones',
        'Includes spacing, quantities, and seasonal interest notes',
        'Affordable option when hardscape is already in place',
      ],
      cons: [
        'Does not address grading, drainage, or hardscape',
        'Assumes existing bed layout and soil conditions',
        'Plant availability may vary by season at nurseries',
        'Does not include installation specifications',
      ],
      maintenance: 'Follow watering and care instructions for new plantings. Reference plan when adding complementary plants later. Update as plants mature and beds evolve.',
      durability: 'Planting plans guide the first 5-10 years of growth. Adjust spacing and additions as plants reach mature size.',
    },
  ],
  'lawn-care': [
    {
      name: 'Cool-Season Grass Mix (Kentucky Bluegrass, Fescue)',
      pros: [
        'Thrives in Iowa spring and fall temperatures',
        'Dense, dark green turf ideal for lawns',
        'Good traffic tolerance when established',
        'Self-repairs through underground rhizomes',
      ],
      cons: [
        'Goes dormant and browns in summer drought without irrigation',
        'Requires regular mowing during growing season',
        'Susceptible to grubs and lawn diseases',
        'Needs fertilization program for best appearance',
      ],
      maintenance: 'Mow at 3-4 inches throughout growing season. Water deeply once per week in dry periods. Aerate annually in fall. Fertilize spring and fall. Apply pre-emergent weed control in spring.',
      durability: 'With proper care, cool-season lawns remain healthy indefinitely. Periodic overseeding every 2-3 years maintains density.',
    },
    {
      name: 'Fertilizer Program (Granular)',
      pros: [
        'Slow-release formula feeds grass steadily over weeks',
        'Balanced N-P-K ratios for Iowa soil conditions',
        'Easy to apply with broadcast spreader',
        'Cost-effective compared to liquid fertilization',
      ],
      cons: [
        'Requires watering or rainfall to activate',
        'Can burn grass if applied too heavily',
        'Granules can scatter onto hardscape if not careful',
        'Less immediate greening than liquid applications',
      ],
      maintenance: 'Apply on schedule: early spring, late spring, summer, and fall. Water in within 24 hours. Store unused product in a dry, temperature-controlled location.',
      durability: 'Seasonal. A typical lawn fertilization program runs April through October with 4-6 applications per year.',
    },
    {
      name: 'Liquid Fertilizer Application',
      pros: [
        'Rapid green-up visible within days of application',
        'Even coverage when applied with professional spray equipment',
        'Can combine with weed control in a single pass',
        'Absorbs through both roots and foliage',
      ],
      cons: [
        'Requires professional application equipment',
        'More frequent applications needed than slow-release granular',
        'Can burn grass if applied in hot, dry conditions',
        'Higher per-application cost than granular programs',
      ],
      maintenance: 'Follow professional application schedule, typically every 4-6 weeks during growing season. Water lightly after application. Avoid mowing for 24 hours post-treatment.',
      durability: 'Seasonal program. Liquid applications provide 4-6 weeks of feeding per treatment.',
    },
    {
      name: 'Organic / Slow-Release Fertilizer',
      pros: [
        'Feeds soil biology along with the grass',
        'Lower burn risk than synthetic quick-release products',
        'Improves long-term soil health in Iowa clay',
        'Safer around children, pets, and waterways',
      ],
      cons: [
        'Slower visible results than synthetic fertilizers',
        'Higher cost per application',
        'Odor during application (compost-based products)',
        'May not provide enough nitrogen for severely depleted lawns',
      ],
      maintenance: 'Apply 2-3 times per growing season. Water in after application. Combine with core aeration for best soil penetration. Monitor results and adjust program as needed.',
      durability: 'Seasonal with cumulative soil benefits. Organic matter builds soil fertility over multiple seasons.',
    },
  ],
  'tree-service': [
    {
      name: 'Crane-Assisted Tree Removal',
      pros: [
        'Safest method for large or hazardous trees near structures',
        'Minimizes damage to surrounding landscape',
        'Can remove trees piece by piece in tight spaces',
        'Faster than manual rigging for large trees',
      ],
      cons: [
        'Higher cost due to crane equipment',
        'Requires adequate access for crane setup',
        'Not available for all property layouts',
        'May require permits for street-side work',
      ],
      maintenance: 'Post-removal, grind stump and backfill hole. Monitor surrounding trees for changes in wind exposure. Landscape the area to prevent erosion.',
      durability: 'Removal is permanent. Stump grinding eliminates regrowth. The site is ready for replanting or landscaping.',
    },
    {
      name: 'Sectional Dismantling (Manual Rigging)',
      pros: [
        'No crane needed, works in tight-access areas',
        'Less expensive than crane removal for smaller trees',
        'Careful control over each piece as it is lowered',
        'Experienced climbers can handle complex situations',
      ],
      cons: [
        'Slower than crane-assisted removal',
        'Higher physical demand on the crew',
        'Limited by tree condition and climber skill',
        'More pieces mean more cleanup time',
      ],
      maintenance: 'Same as crane removal. Stump grinding, backfill, and site restoration complete the job. Replant if desired.',
      durability: 'Permanent removal. The tree is gone and the stump is ground below grade.',
    },
    {
      name: 'Bucket Truck Removal',
      pros: [
        'Crew works from bucket instead of climbing the tree',
        'Safer for dead, diseased, or structurally compromised trees',
        'Efficient for trees along driveways and open areas',
        'Reduces damage to lawn compared to crane setup',
      ],
      cons: [
        'Requires adequate access for truck positioning',
        'Limited reach compared to crane for very tall trees',
        'Not suitable for trees surrounded by structures or tight spaces',
        'May require trimming lower branches for bucket access',
      ],
      maintenance: 'Grind stump and backfill after removal. Monitor surrounding trees for new wind exposure. Replant or landscape the area to prevent erosion.',
      durability: 'Permanent removal. Stump grinding below grade prevents regrowth.',
    },
    {
      name: 'Stump Grinding & Root Removal',
      pros: [
        'Eliminates tripping hazards and mowing obstacles',
        'Prevents stump sprouting and fungal decay spread',
        'Wood chips can be used as mulch on site',
        'Prepares area for replanting or sod',
      ],
      cons: [
        'Leaves a mulch-filled hole that settles over time',
        'Large root systems may require multiple passes',
        'Underground utilities must be located before grinding',
        'Wood chips from diseased trees should not be reused as mulch',
      ],
      maintenance: 'Backfill hole with topsoil after grinding. Allow to settle, then add more fill. Seed or sod the area. Monitor for any remaining root sprouting.',
      durability: 'Permanent. Ground stumps do not regrow. Root decay continues underground over 2-5 years.',
    },
  ],
  'landscape-maintenance': [
    {
      name: 'Shredded Hardwood Mulch',
      pros: [
        'Natural dark color complements all landscape styles',
        'Breaks down slowly, adding organic matter to soil',
        'Stays in place better than bark nuggets',
        'Good weed suppression and moisture retention',
      ],
      cons: [
        'Color fades to gray over the growing season',
        'Needs annual refresh for best appearance',
        'Can harbor slugs and snails in wet conditions',
        'Acidic as it decomposes, may affect pH over time',
      ],
      maintenance: 'Refresh to 2-3 inch depth annually. Fluff with rake in spring to restore appearance. Keep 2-3 inches from plant stems. Remove decomposed layers every 2-3 years.',
      durability: 'One growing season. Annual mulching is standard for best appearance and performance.',
    },
    {
      name: 'Pre-Emergent Herbicide (Granular)',
      pros: [
        'Prevents crabgrass and annual weed seeds from germinating',
        'Applied once in spring covers the whole season',
        'Safe for established lawns when applied correctly',
        'Reduces need for spot-spraying weeds later',
      ],
      cons: [
        'Must be applied before soil temperatures reach 55°F',
        'Will also prevent grass seed from germinating',
        'Requires even application for consistent coverage',
        'Effectiveness varies with rainfall and soil type',
      ],
      maintenance: 'Apply in early spring before weed seeds germinate. Water in within 7 days. Do not overseed treated areas for 8-12 weeks. Reapply in late spring for extended control.',
      durability: 'Single application provides 8-12 weeks of weed prevention. A second application extends coverage through the growing season.',
    },
    {
      name: 'Dyed Mulch (Black/Brown/Red)',
      pros: [
        'Consistent color that lasts longer than natural hardwood',
        'Popular for front-yard beds and high-visibility areas',
        'Same weed suppression and moisture retention as natural mulch',
        'Carbon-based dyes are safe for plants and soil',
      ],
      cons: [
        'Color fades faster in full sun exposure',
        'More expensive than undyed hardwood mulch',
        'Dye does not improve performance, only appearance',
        'Some homeowners prefer the natural undyed look',
      ],
      maintenance: 'Rake in spring to expose fresh color underneath. Top up to 2-3 inch depth annually. Keep pulled back from plant stems and foundations.',
      durability: '12-18 months. Color retention is the main advantage over natural hardwood mulch.',
    },
    {
      name: 'Selective Post-Emergent Herbicide',
      pros: [
        'Targets broadleaf weeds without harming grass',
        'Effective on dandelions, clover, and creeping Charlie',
        'Applied as spot treatment or blanket spray on lawns',
        'Works when pre-emergent timing was missed',
      ],
      cons: [
        'Must be applied when weeds are actively growing',
        'Temperature and weather restrictions apply',
        'Multiple applications may be needed for persistent weeds',
        'Not effective on grassy weeds like crabgrass once established',
      ],
      maintenance: 'Apply when weeds are young and actively growing. Avoid mowing 24 hours before and after treatment. Follow label rates for Iowa conditions. Re-treat persistent weeds as needed.',
      durability: 'Seasonal control. Post-emergent treatments manage existing weeds; combine with pre-emergent for full-season coverage.',
    },
  ],
  'sod-installation': [
    {
      name: 'Kentucky Bluegrass Sod',
      pros: [
        'Dense, dark green turf with excellent appearance',
        'Self-repairs through rhizome root system',
        'Good traffic tolerance once established',
        'Preferred variety for residential lawns in Iowa',
      ],
      cons: [
        'Goes dormant in extended summer drought without water',
        'Higher water needs than tall fescue varieties',
        'Susceptible to lawn diseases in hot, humid weather',
        'More expensive than tall fescue sod',
      ],
      maintenance: 'Water deeply 2-3 times per week for first 3 weeks. Mow at 3-4 inches after roots establish. Fertilize 6 weeks after installation. Follow standard lawn care program thereafter.',
      durability: 'With proper care, bluegrass sod provides a thick, durable lawn for 20+ years. Periodic overseeding maintains density.',
    },
    {
      name: 'Tall Fescue Sod',
      pros: [
        'More drought-tolerant than Kentucky bluegrass',
        'Deep root system handles Iowa summers better',
        'Stays green longer during dry periods',
        'Good choice for sunny, high-traffic areas',
      ],
      cons: [
        'Coarser texture than bluegrass',
        'Does not self-repair as well as rhizome grasses',
        'Can form clumps if not mowed regularly',
        'Less uniform appearance than bluegrass',
      ],
      maintenance: 'Same watering schedule as bluegrass during establishment. Mow at 3-4 inches. Overseed bare spots annually in fall. Fertilize on standard schedule.',
      durability: '10-15 years with proper care. Tall fescue is tough but requires regular overseeding to maintain density.',
    },
    {
      name: 'Bluegrass / Fescue Blend Sod',
      pros: [
        'Combines bluegrass beauty with fescue drought tolerance',
        'Most popular sod choice for Cedar Falls and Waterloo residential lawns',
        'Balanced performance in Iowa sun and partial shade',
        'Good traffic tolerance once established',
      ],
      cons: [
        'Blend ratios vary by sod farm and season',
        'Still needs regular watering during establishment',
        'May thin in deep shade where fescue dominates',
        'Mid-range cost between pure bluegrass and pure fescue',
      ],
      maintenance: 'Water deeply 2-3 times per week for first 3 weeks. Mow at 3-4 inches once roots establish. Fertilize 6 weeks after installation. Follow standard lawn care program.',
      durability: '15-20 years with proper care. Periodic overseeding maintains blend balance and density.',
    },
    {
      name: 'Perennial Ryegrass Overseed',
      pros: [
        'Fast germination for quick patch repair (5-10 days)',
        'Adds quick green color to thin or damaged lawns',
        'Good companion seed mixed with bluegrass or fescue',
        'Affordable option for large bare areas before sod',
      ],
      cons: [
        'Not a standalone lawn grass for Iowa winters',
        'Shallow root system, less drought tolerant than fescue',
        'Can dominate if over-applied, creating a patchy look',
        'Requires consistent moisture for germination',
      ],
      maintenance: 'Keep seedbed moist until germination. Mow when new grass reaches 4 inches. Limit to 10-20% of total seed mix when blending. Overseed thin areas each fall.',
      durability: 'Perennial ryegrass persists 3-5 years in Iowa lawns. Best used as a blend component or for quick repairs.',
    },
  ],
  'mulching': [
    {
      name: 'Shredded Hardwood Mulch',
      pros: [
        'Best overall choice for Iowa landscape beds',
        'Natural dark brown color complements all plants',
        'Stays in place better than bark nuggets',
        'Adds organic matter as it decomposes',
      ],
      cons: [
        'Color fades to gray over the season',
        'Annual replacement recommended',
        'Can float in heavy rain on slopes',
        'May stain concrete and siding if wet',
      ],
      maintenance: 'Rake and fluff in spring to refresh appearance. Top up to maintain 2-3 inch depth. Keep pulled back from plant stems and tree trunks. Replace entirely every 2-3 years.',
      durability: '12-18 months. Annual refresh is standard for best appearance and weed suppression.',
    },
    {
      name: 'Dyed Mulch (Black/Brown/Red)',
      pros: [
        'Rich, consistent color that lasts longer than undyed',
        'Holds color 12-18 months before significant fading',
        'Carbon-based dye is safe for plants and soil',
        'Popular for high-visibility front beds',
      ],
      cons: [
        'Color fades faster in full sun exposure',
        'More expensive than undyed hardwood mulch',
        'Some homeowners prefer natural, undyed look',
        'Dye does not improve performance, only appearance',
      ],
      maintenance: 'Same as shredded hardwood. Rake in spring to expose fresh color underneath. Top up annually. Replace every 2-3 years.',
      durability: '12-18 months. Color retention is the main advantage, but performance is similar to natural hardwood mulch.',
    },
    {
      name: 'Cedar Mulch',
      pros: [
        'Lasts 2-3 years, longer than hardwood',
        'Natural oils resist insects and decay',
        'Pleasant natural scent',
        'Light color that does not fade as quickly',
      ],
      cons: [
        'More expensive than hardwood mulch',
        'Does not add as much organic matter to soil',
        'Light color can look washed out in some landscapes',
        'Scent fades after a few weeks',
      ],
      maintenance: 'Refresher applications every 2-3 years instead of annual. Rake and fluff between applications. Add thin layer to restore appearance as needed.',
      durability: '2-3 years. Cedar decomposes slowly, making it a good choice for low-maintenance beds.',
    },
  ],
  'rock-landscaping': [
    {
      name: 'River Rock (Pea Gravel to 3-inch)',
      pros: [
        'Smooth, rounded appearance works in dry creek beds and pathways',
        'Drains well and does not wash away',
        'Available in various sizes for different applications',
        'Permanent, no annual replacement needed',
      ],
      cons: [
        'Difficult to walk on in loose form without stepping stones',
        'Can migrate into lawn areas over time',
        'Hard to remove once installed',
        'Higher upfront cost than mulch',
      ],
      maintenance: 'Rake to redistribute and remove debris annually. Blow leaves off with leaf blower. Top up thin areas every 3-5 years. Pull weeds that establish in joints.',
      durability: 'Permanent. River rock does not decompose or fade. It may need occasional cleaning to remove dirt buildup.',
    },
    {
      name: 'Landscape Boulders (Limestone/Granite)',
      pros: [
        'Natural centerpiece that anchors landscape beds',
        'Iowa limestone is locally sourced and matches the terrain',
        'Permanent feature that requires zero maintenance',
        'Creates visual weight and structure in the landscape',
      ],
      cons: [
        'Very heavy, requires equipment to place',
        'Difficult to move once positioned',
        'Limited to specific applications',
        'Higher material and transportation cost',
      ],
      maintenance: 'No maintenance required. Boulders may develop moss or lichen over time, which some homeowners prefer for a natural look. Power wash if desired.',
      durability: 'Permanent. Natural boulders last indefinitely and develop an attractive patina over time.',
    },
    {
      name: 'Flagstone Steppers',
      pros: [
        'Natural walking surface with unique character',
        'Each stepper is a one-of-a-kind shape',
        'Can be set in rock, mulch, or grass',
        'Handles Iowa freeze-thaw well when properly set',
      ],
      cons: [
        'Irregular shapes require careful fitting',
        'Can become uneven over time without proper base',
        'Heavy and labor-intensive to install',
        'Higher cost than manufactured stepping stones',
      ],
      maintenance: 'Re-level any stones that settle unevenly each spring. Clean with water and mild detergent as needed. Re-set in gravel base if movement continues.',
      durability: '50+ years. Flagstone is extremely durable and develops an attractive weathered appearance over time.',
    },
  ],
  'tree-planting': [
    {
      name: 'Balled-and-Burlapped (B&B) Trees',
      pros: [
        'Larger specimen trees available immediately',
        'Root ball protected by burlap during transport',
        'Established canopy provides instant impact',
        'Best option for significant shade trees',
      ],
      cons: [
        'Heavier and harder to handle than container trees',
        'Larger root ball requires bigger planting hole',
        'More expensive than container-grown trees',
        'Root loss during digging can slow establishment',
      ],
      maintenance: 'Water deeply once weekly for first 2 years. Keep mulch ring 3 feet wide. Stake for first year if needed. Remove burlap from top of root ball before planting.',
      durability: 'B&B trees, once established, have the same lifespan as any tree of that species. Proper planting is critical.',
    },
    {
      name: 'Container-Grown Trees',
      pros: [
        'Root system intact from nursery to planting hole',
        'Lighter and easier to handle than B&B',
        'Less transplant shock, faster establishment',
        'Wider planting window through the growing season',
      ],
      cons: [
        'Limited to smaller sizes than B&B',
        'Can develop circling roots if pot-bound',
        'Less immediate visual impact than larger specimens',
        'May need more watering in first season',
      ],
      maintenance: 'Same watering schedule as B&B. Check for circling roots before planting and correct them. Stake only if necessary for wind protection.',
      durability: 'Container trees often establish faster and catch up to B&B trees within 2-3 years due to less transplant shock.',
    },
    {
      name: 'Bare Root Trees (Spring Planting)',
      pros: [
        'Most affordable option for larger quantities of trees',
        'Lightweight and easy to transport and handle',
        'Wide variety available from specialty nurseries',
        'Roots spread naturally without container or burlap constraints',
      ],
      cons: [
        'Must be planted during dormant season (early spring)',
        'No soil ball means roots dry out quickly if not handled carefully',
        'Smaller caliper sizes than B&B specimens',
        'Higher mortality if planting or watering is inconsistent',
      ],
      maintenance: 'Plant immediately upon delivery. Soak roots in water for 1-2 hours before planting. Water deeply weekly for first 2 years. Mulch 3-foot ring, keep off trunk.',
      durability: 'Bare root trees that establish well have the same lifespan as any tree of that species. Critical first season determines long-term success.',
    },
  ],
  'shrub-installation': [
    {
      name: 'Deciduous Shrubs (Hydrangea, Ninebark, Spirea)',
      pros: [
        'Seasonal interest through flowers, foliage, and fall color',
        'Wide variety of sizes, shapes, and colors',
        'Fast-growing for quick landscape impact',
        'Many varieties are Iowa-native or adapted',
      ],
      cons: [
        'Bare stems in winter without evergreen structure',
        'Some varieties need annual pruning for best form',
        'Flowering depends on proper pruning timing',
        'More maintenance than evergreen options',
      ],
      maintenance: 'Prune at the correct time for each variety. Water deeply weekly during first growing season. Fertilize in spring. Mulch annually to maintain 2-3 inch depth.',
      durability: '15-30 years depending on variety. Regular pruning and care extend the productive life of ornamental shrubs.',
    },
    {
      name: 'Evergreen Shrubs (Boxwood, Yew, Juniper)',
      pros: [
        'Year-round structure and color in the landscape',
        'Provides privacy screening and wind protection',
        'Low-maintenance once established',
        'Forms the backbone of foundation plantings',
      ],
      cons: [
        'Slow-growing compared to deciduous shrubs',
        'Winter burn possible on exposed varieties',
        'Some varieties outgrow their space if not selected carefully',
        'Limited flower and fall color interest',
      ],
      maintenance: 'Water deeply during dry periods. Prune in early spring before new growth. Protect from winter burn with anti-desiccant if needed. Monitor for pests.',
      durability: '20-50+ years depending on variety. Evergreen shrubs are long-lived and form the permanent structure of the landscape.',
    },
    {
      name: 'Native Iowa Shrubs (Dogwood, Viburnum, Sumac)',
      pros: [
        'Adapted to Iowa soil, climate, and rainfall patterns',
        'Support local pollinators and wildlife',
        'Lower water needs once established',
        'Natural appearance that fits Cedar Falls and Waterloo landscapes',
      ],
      cons: [
        'Less formal appearance than cultivated varieties',
        'Some natives spread by suckering if not managed',
        'Limited flower color options compared to hybrids',
        'Availability varies seasonally at local nurseries',
      ],
      maintenance: 'Water weekly during first growing season. Minimal pruning needed beyond removing dead wood. Allow natural form or lightly shape in late winter. Mulch annually.',
      durability: '20-40 years. Native shrubs are well-adapted and often outlive non-native alternatives in Iowa conditions.',
    },
    {
      name: 'Ornamental Grasses & Groundcovers',
      pros: [
        'Low-maintenance fill for beds, slopes, and under trees',
        'Grasses add movement and winter interest',
        'Groundcovers suppress weeds in difficult areas',
        'Many varieties handle Iowa heat and cold',
      ],
      cons: [
        'Grasses need cutting back each spring',
        'Some grasses can self-seed and spread aggressively',
        'Groundcovers take 1-2 seasons to fill in completely',
        'Not suitable as standalone foundation plantings',
      ],
      maintenance: 'Cut ornamental grasses to 4-6 inches in early spring. Water groundcovers weekly during establishment. Divide overcrowded grasses every 3-4 years. Edge beds to contain spread.',
      durability: '10-20 years for ornamental grasses with division. Groundcovers persist indefinitely when properly sited.',
    },
  ],
  'commercial-landscaping': [
    {
      name: 'Commercial Turf Management',
      pros: [
        'Professional-grade equipment for large properties',
        'Consistent mowing height and frequency',
        'Integrated fertilization and weed control program',
        'Snow removal coordination available',
      ],
      cons: [
        'Higher monthly cost than residential service',
        'Scheduling must accommodate business hours',
        'Large properties require more equipment and crew time',
        'Irrigation system maintenance may be separate',
      ],
      maintenance: 'Weekly mowing during growing season. Monthly fertilization April-October. Pre-emergent in spring. Aeration in fall. Leaf removal in autumn. Snow removal on-call.',
      durability: 'Ongoing service. Commercial turf requires consistent care to maintain professional appearance year-round.',
    },
    {
      name: 'Commercial Hardscape (Pavers, Walls, Walkways)',
      pros: [
        'Durable materials rated for high traffic',
        'Commercial-grade base for heavy loads',
        'ADA-compliant accessibility options',
        'Long warranty on materials and installation',
      ],
      cons: [
        'Higher material cost than residential-grade',
        'Longer installation timeline for commercial sites',
        'May require special permitting and inspections',
        'Disruption to business operations during installation',
      ],
      maintenance: 'Inspect annually for settling or damage. Power wash and re-seal every 3-5 years. Repair damaged sections promptly. Keep drainage clear.',
      durability: '30-50 years with commercial-grade materials and proper base construction.',
    },
    {
      name: 'Seasonal Color / Annual Plantings',
      pros: [
        'Fresh, vibrant displays rotated spring, summer, and fall',
        'High visual impact for business entrances and signage',
        'Flexible designs that change with seasons and promotions',
        'Professional installation and removal included',
      ],
      cons: [
        'Recurring cost each planting season',
        'Requires regular watering during hot Iowa summers',
        'Annuals must be replaced twice per year minimum',
        'Not a permanent landscape solution',
      ],
      maintenance: 'Water daily or install drip irrigation during establishment. Deadhead spent blooms weekly. Replace with seasonal rotations in spring and fall. Fertilize monthly during display season.',
      durability: 'One season per planting. Spring displays last May-June; fall displays last September through frost.',
    },
    {
      name: 'Commercial Mulch & Bed Maintenance',
      pros: [
        'Consistent, professional appearance across large properties',
        'Bulk mulch delivery and installation for efficiency',
        'Weed suppression reduces ongoing maintenance costs',
        'Scheduled refresh keeps properties looking sharp year-round',
      ],
      cons: [
        'Annual mulch cost adds up on large commercial sites',
        'Color fades by mid-summer without refresh',
        'Edging and bed lines need periodic redefinition',
        'Leaf cleanup in fall adds to maintenance schedule',
      ],
      maintenance: 'Refresh mulch to 2-3 inch depth annually in spring. Edge beds twice per year. Remove weeds monthly during growing season. Blow or rake leaves in fall.',
      durability: 'Annual mulch cycle. Proper depth and edging maintain professional appearance throughout the growing season.',
    },
  ],
  'residential-landscaping': [
    {
      name: 'Custom Landscape Installation Package',
      pros: [
        'Complete service from design through final walkthrough',
        'All materials and labor included in one contract',
        'Project managed by a single point of contact',
        'Warranty on plants and hardscape work',
      ],
      cons: [
        'Single contract cost can be higher than phased approach',
        'Scheduling depends on crew availability and weather',
        'Design changes during installation may affect timeline',
        'Some homeowners prefer DIY for portions of the work',
      ],
      maintenance: 'Follow care instructions provided at final walkthrough. Water new plantings deeply. Keep mulch fresh. Contact us for ongoing maintenance plans.',
      durability: 'Landscape installations, with proper care, provide 20+ years of enjoyment. Hardscape lasts longer, plantings mature over time.',
    },
    {
      name: 'Phased Landscape Plan',
      pros: [
        'Spread project cost over multiple seasons',
        'Adjust each phase based on budget and priorities',
        'Learn from earlier phases before committing to later ones',
        'Less disruption to the property at any one time',
      ],
      cons: [
        'Longer timeline to complete the full vision',
        'Plant availability may change between phases',
        'Later phases may cost more due to material price changes',
        'Requires discipline to stick with the original master plan',
      ],
      maintenance: 'Maintain completed phases while planning next ones. Keep mulch fresh. Prune as needed. Store the master plan for reference.',
      durability: 'The phased approach allows for adjustments over time. Each phase is built to the same quality standard regardless of timing.',
    },
    {
      name: 'Hardscape-Focused Package',
      pros: [
        'Prioritizes patios, walkways, retaining walls, and drainage',
        'Immediate usability and curb appeal improvement',
        'Structures last decades regardless of planting season',
        'Can be completed in a single season',
      ],
      cons: [
        'Softscape plantings planned separately or added later',
        'Higher upfront cost concentrated in one phase',
        'Construction disruption to yard access during install',
        'Planting beds around new hardscape may need follow-up',
      ],
      maintenance: 'Seal pavers and stone surfaces every 3-5 years. Inspect walls and drainage annually. Add plantings when ready. Keep joints clean and weed-free.',
      durability: 'Hardscape components last 25-50+ years. Plantings added later mature on their own timeline.',
    },
    {
      name: 'Planting & Softscape Package',
      pros: [
        'Focuses on trees, shrubs, beds, and lawn establishment',
        'Lower cost entry point than full landscape renovation',
        'Best installed in spring or fall for plant health',
        'Immediate green impact and seasonal color',
      ],
      cons: [
        'Does not address drainage, grading, or hardscape needs',
        'Plants take 2-3 years to reach mature appearance',
        'Existing hardscape or drainage issues remain unaddressed',
        'May need hardscape additions later for full functionality',
      ],
      maintenance: 'Water new plantings deeply weekly for first 2 years. Mulch beds annually. Follow pruning schedule for shrubs. Mow and fertilize lawn on standard program.',
      durability: 'Plantings mature over 5-10 years. Trees and shrubs become permanent landscape features with proper care.',
    },
  ],
  'grading': [
    {
      name: 'Cut and Fill Grading',
      pros: [
        'Balances soil on-site without importing or exporting',
        'Cost-effective for properties with varying terrain',
        'Creates level building pads and usable yard space',
        'Solves drainage problems by reshaping the surface',
      ],
      cons: [
        'Limited by available soil on the property',
        'Heavy equipment access required',
        'Soil compaction from equipment needs remediation',
        'Not suitable for all property sizes',
      ],
      maintenance: 'Monitor for settling after heavy rains. Add fill to low spots as needed. Maintain grass or ground cover to prevent erosion. Re-grade if drainage issues reappear.',
      durability: 'Permanent. Properly compacted fill and cut slopes remain stable for the life of the property.',
    },
    {
      name: 'Laser Grading',
      pros: [
        'Precision to within 1/4 inch over the entire area',
        'Ensures consistent slope for proper drainage',
        'Ideal for final grade before sod or seed',
        'Fast and efficient for large open areas',
      ],
      cons: [
        'Requires specialized laser equipment and operator training',
        'Not practical for small, tight, or heavily landscaped areas',
        'Higher hourly rate than conventional grading',
        'Best results on relatively clear, open sites',
      ],
      maintenance: 'Minimal once established. Keep grass cover healthy to prevent erosion. Monitor for settling. Touch up any low spots that develop after heavy rain.',
      durability: 'Permanent. Laser grading achieves an accurate surface that remains stable when properly maintained.',
    },
    {
      name: 'Imported Topsoil & Finish Grade',
      pros: [
        'Brings quality soil to sites with poor or depleted topsoil',
        'Essential before sod, seed, or garden bed installation',
        'Covers rough graded subgrade with plantable material',
        'Improves drainage on heavy clay when blended properly',
      ],
      cons: [
        'Adds material and delivery cost to grading projects',
        'Quality varies by supplier; inspection recommended',
        'Settles 10-20% in first season, requiring touch-up',
        'Can introduce weed seeds if not properly screened',
      ],
      maintenance: 'Allow to settle before final seed or sod. Top-dress low spots after first season. Maintain grass or mulch cover to prevent erosion. Test soil pH before planting.',
      durability: 'Permanent soil layer. Annual compost top-dressing maintains fertility for plantings.',
    },
    {
      name: 'Class 5 Base Gravel (Compactable Aggregate)',
      pros: [
        'Creates stable base for driveways, patios, and walkways',
        'Compacts to a solid, load-bearing surface',
        'Drains well, preventing frost heave in Iowa winters',
        'Standard material for hardscape and paving base prep',
      ],
      cons: [
        'Not a finished surface on its own',
        'Requires proper compaction equipment for best results',
        'Dusty during installation and dry weather',
        'Must be capped with pavers, asphalt, or concrete',
      ],
      maintenance: 'Compact and grade before capping with finished surface. Add material to low spots if settling occurs before capping. Keep covered with finished material promptly.',
      durability: 'Permanent base layer. Properly compacted Class 5 provides decades of stable support under hardscape.',
    },
  ],
  'preservation-restoration': [
    {
      name: 'Soil Amendment (Compost/Topsoil Mix)',
      pros: [
        'Improves soil structure in heavy Iowa clay',
        'Adds organic matter and nutrients',
        'Enhances drainage and root penetration',
        'Supports beneficial soil microorganisms',
      ],
      cons: [
        'Requires incorporation into existing soil for best results',
        'Quality varies by source and composition',
        'Can introduce weed seeds if not composted properly',
        'Multiple applications may be needed for severely depleted soil',
      ],
      maintenance: 'Top-dress with compost annually. Aerate compacted areas. Test soil pH every 2-3 years and amend as needed. Maintain mulch layer to feed soil biology.',
      durability: 'Soil improvement is semi-permanent. Annual maintenance keeps organic matter levels high. Neglect allows soil to revert to compacted state over time.',
    },
    {
      name: 'Erosion Control Blanket',
      pros: [
        'Holds soil in place on slopes during establishment',
        'Biodegradable material breaks down naturally',
        'Protects seed from washing away in rain',
        'Reduces sediment runoff from restoration sites',
      ],
      cons: [
        'Visible on the surface until vegetation establishes',
        'Not effective on very steep slopes without additional measures',
        'Must be staked securely to stay in place',
        'Can be difficult to mow through if not fully decomposed',
      ],
      maintenance: 'Leave in place to biodegrade naturally. Monitor for erosion underneath. Repair any tears or loose edges. Seed any bare spots that appear.',
      durability: 'Temporary. Erosion blankets last 6-18 months depending on material. By then, vegetation should be established.',
    },
    {
      name: 'Native Prairie Seed Mix',
      pros: [
        'Restores Iowa-native grasses and wildflowers',
        'Deep root systems improve soil structure over time',
        'Low maintenance once established (annual mowing)',
        'Supports pollinators and local ecosystem health',
      ],
      cons: [
        'Takes 2-3 years to fully establish and bloom',
        'Weedy appearance during establishment phase',
        'Not suitable for high-traffic or formal areas',
        'Requires site prep and weed control during establishment',
      ],
      maintenance: 'Mow once annually in late spring after wildflowers set seed. Conduct controlled burn every 3-5 years if appropriate. Monitor for invasive species. Minimal watering after year two.',
      durability: 'Permanent once established. Native prairie plantings persist indefinitely with annual maintenance mowing.',
    },
    {
      name: 'Straw Mulch (Erosion Control)',
      pros: [
        'Inexpensive, readily available erosion control material',
        'Protects seed and soil on slopes during germination',
        'Biodegrades naturally, adding organic matter to soil',
        'Easy to apply by hand or blower on restoration sites',
      ],
      cons: [
        'Can blow away in wind if not crimped or tacked down',
        'Weed seeds may be present in unprocessed straw',
        'Less effective on steep slopes than erosion blankets',
        'Temporary, requires vegetation to establish underneath',
      ],
      maintenance: 'Leave in place until grass or native seed establishes. Reapply if wind or rain displaces coverage. Remove excess once vegetation covers 70% of area.',
      durability: 'Temporary, 3-6 months. Straw biodegrades as vegetation establishes underneath.',
    },
  ],
  'hydroseeding': [
    {
      name: 'Standard Hydroseed Mix',
      pros: [
        'Seed, fertilizer, and mulch applied in one pass',
        'Fast establishment for large areas',
        'Good erosion control on moderate slopes',
        'Cost-effective for new lawns and bare spots',
      ],
      cons: [
        'Requires consistent watering for first 2-3 weeks',
        'Results vary with weather and soil conditions',
        'Seed germination depends on soil contact and moisture',
        'Thinner coverage than sod initially',
      ],
      maintenance: 'Keep consistently moist for first 2-3 weeks. Reduce watering frequency after germination. Mow when grass reaches 4 inches. Fertilize after 6 weeks.',
      durability: 'Once established, hydroseeded lawns have the same durability as sod. Deeper root systems from natural germination can improve drought tolerance.',
    },
    {
      name: 'Hydroseed with Tackifier',
      pros: [
        'Bonds seed and mulch to steeper slopes',
        'Better erosion control on inclines',
        'Reduces seed washout during heavy rain',
        'Improved germination rates on challenging sites',
      ],
      cons: [
        'Higher cost than standard hydroseed mix',
        'Tackifier can create a crust that may slow emergence',
        'Not necessary for flat or gently sloped areas',
        'Application requires more precise equipment',
      ],
      maintenance: 'Same watering and care as standard hydroseed. The tackifier will break down naturally over 4-8 weeks as the grass establishes.',
      durability: 'Same as standard hydroseed. The tackifier provides early protection but does not affect long-term lawn durability.',
    },
    {
      name: 'Fast-Germinating Erosion Control Mix',
      pros: [
        'Annual ryegrass germinates in 5-7 days for quick cover',
        'Stabilizes slopes and bare soil during construction',
        'Buys time while permanent grass mix establishes',
        'Cost-effective for large disturbed areas',
      ],
      cons: [
        'Annual ryegrass dies off after first season',
        'Must be overseeded with permanent mix for lasting lawn',
        'Thin coverage if used alone without permanent seed',
        'Not suitable as a standalone lawn solution',
      ],
      maintenance: 'Keep moist until germination. Overseed with permanent mix in fall after annual ryegrass peaks. Mow when grass reaches 4 inches. Follow standard lawn care after permanent mix establishes.',
      durability: 'Temporary cover for one season. Permanent grass mix takes over for long-term durability.',
    },
    {
      name: 'Shade-Tolerant Lawn Mix',
      pros: [
        'Fine fescue varieties thrive in partial to full shade',
        'Better performance under trees than Kentucky bluegrass',
        'Lower water and fertilizer needs than sun-loving mixes',
        'Ideal for north-facing yards and wooded properties',
      ],
      cons: [
        'Slower to establish than sun-loving mixes',
        'Less traffic tolerance than bluegrass or tall fescue',
        'Thin appearance if planted in full sun by mistake',
        'May still struggle in dense shade under mature trees',
      ],
      maintenance: 'Keep consistently moist during establishment. Mow at 3-4 inches. Fertilize lightly in spring and fall. Overseed thin areas annually. Prune tree canopy if possible to increase light.',
      durability: '10-15 years with proper care. Shade lawns need more frequent overseeding than full-sun lawns.',
    },
  ],
  'snow-removal': [
    {
      name: 'Push Plowing (Driveways & Parking Lots)',
      pros: [
        'Fast clearing of large paved areas',
        'Less physical labor than shoveling',
        'Can handle heavy accumulations of 6+ inches',
        'Seasonal contracts available for priority service',
      ],
      cons: [
        'Not suitable for delicate paver surfaces',
        'Can leave thin layer of snow on surface',
        'Requires minimum accumulation (usually 2 inches)',
        'Scheduling depends on storm timing and forecast',
      ],
      maintenance: 'Pre-treat surfaces with salt or de-icer before predicted storms. Clear snow before it compacts into ice. Post-treat high-traffic areas for traction.',
      durability: 'Snow removal is a seasonal service. Equipment and methods are designed for repeated use throughout Iowa winters.',
    },
    {
      name: 'Hand Shoveling (Walkways & Steps)',
      pros: [
        'Precision clearing of stairs, landings, and narrow paths',
        'Safe for delicate surfaces like paver patios',
        'Complete removal down to the surface',
        'Can access areas equipment cannot reach',
      ],
      cons: [
        'Labor-intensive for large areas',
        'Slower than mechanical methods',
        'Physical strain on the crew',
        'Higher cost per square foot than plowing',
      ],
      maintenance: 'Use plastic shovels on paver surfaces to avoid damage. Apply ice melt after clearing for traction. Re-clear if freezing rain follows snowfall.',
      durability: 'Same service structure. Hand shoveling complements plowing for complete snow removal coverage.',
    },
    {
      name: 'Ice Melt & De-Icer Application',
      pros: [
        'Prevents ice formation on walkways and steps',
        'Calcium chloride works in Iowa cold down to -25°F',
        'Pre-treatment before storms reduces ice bonding',
        'Safer surfaces for family, customers, and delivery access',
      ],
      cons: [
        'Can damage concrete and pavers with overuse',
        'Harmful to adjacent lawn and plantings if over-applied',
        'Pet-safe alternatives cost more than standard rock salt',
        'Requires reapplication during extended cold periods',
      ],
      maintenance: 'Apply before predicted ice events. Use sparingly on paver and concrete surfaces. Shovel first, then treat remaining ice. Flush adjacent plant beds in spring to reduce salt buildup.',
      durability: 'Seasonal service applied as needed throughout Iowa winters, typically November through March.',
    },
    {
      name: 'Walkway Snow Blowing',
      pros: [
        'Faster than hand shoveling for long walkways and paths',
        'Clean removal without scraping delicate surfaces',
        'Handles moderate accumulations efficiently',
        'Good for paver patios and stamped concrete areas',
      ],
      cons: [
        'Not effective for heavy wet snow over 8 inches',
        'Cannot reach tight corners and steps as precisely as shoveling',
        'Noise may be a concern for early morning residential service',
        'Requires access to power outlet or battery equipment',
      ],
      maintenance: 'Clear snow promptly before compaction. Follow with ice melt on steps and landings. Inspect paver surfaces for displacement after blowing. Re-clear if drifting occurs.',
      durability: 'Seasonal service. Snow blowing complements plowing and shoveling for complete property coverage.',
    },
  ],
  'excavation': [
    {
      name: 'Cut and Fill / Compacted Native Soil',
      recommended: true,
      pros: [
        'Uses on-site soil when the grade already has enough material',
        'Cost-effective for most residential cut-and-fill jobs',
        'Creates usable pads for patios, lawns, and retaining walls',
        'Proper compaction prevents settling through Iowa freeze-thaw',
      ],
      cons: [
        'Iowa clay can be hard to work when wet',
        'Poor compaction leads to settling and drainage issues later',
        'Not plantable as a finish surface without topsoil',
        'Heavy equipment access is required for efficient work',
      ],
      maintenance: 'Monitor for settling after the first few heavy rains. Add fill to any low spots before seeding or sod. Keep disturbed areas covered with grass, mulch, or stone so soil does not erode.',
      durability: 'Permanent when compacted in lifts. Properly placed fill stays stable for the life of the landscape or hardscape above it.',
    },
    {
      name: 'Class 5 Compactable Aggregate',
      pros: [
        'Creates a load-bearing base for patios, driveways, and walkways',
        'Compacts to a dense, stable layer that drains well',
        'Resists frost heave better than uncompacted dirt',
        'Standard base material for Iowa hardscape excavation',
      ],
      cons: [
        'Not a finished walking or driving surface on its own',
        'Requires plate compaction in lifts for best results',
        'Dusty during dry installation days',
        'Must be capped with pavers, concrete, or asphalt',
      ],
      maintenance: 'Keep the base graded and compacted until the finished surface is installed. Add material to any settled spots before pavers or concrete go down.',
      durability: 'Permanent base layer. Properly compacted Class 5 supports hardscape for decades.',
    },
    {
      name: 'Screened Topsoil',
      pros: [
        'Finish layer for lawns, beds, and restored excavation areas',
        'Better plant growth than raw Iowa clay subgrade',
        'Covers rough cut-and-fill so the site is ready for seed or sod',
        'Can be blended with compost for new planting beds',
      ],
      cons: [
        'Adds material and delivery cost to excavation projects',
        'Settles 10-20% in the first season',
        'Quality varies by supplier if not screened',
        'Can introduce weeds if the source is not clean',
      ],
      maintenance: 'Allow the first season of settling, then top-dress low spots. Seed or sod promptly so rain does not wash the soil away. Test pH before planting if the area will be a garden bed.',
      durability: 'Permanent soil layer. Annual compost top-dressing keeps planted areas productive.',
    },
    {
      name: 'Clean Drainage Rock',
      pros: [
        'Used in trenches, French drains, and wall backfill after excavation',
        'Keeps water moving instead of pooling in cut areas',
        'Does not break down like soil backfill',
        'Pairs with perforated pipe for long-term drainage',
      ],
      cons: [
        'Higher material cost than reusing native soil',
        'Needs filter fabric so fines do not clog the stone',
        'Not a planting surface',
        'Must be hauled in and placed to spec',
      ],
      maintenance: 'Keep drain outlets clear of debris. Inspect after major storms. Do not cover drainage rock with soil that can wash into the voids.',
      durability: 'Permanent. Clean rock does not decompose and keeps excavated drainage systems working for decades.',
    },
  ],
}

export type ServiceDetailContent = {
  problems: ProblemSolution[]
  processSteps: ServiceProcessStep[]
  benefits: string[]
  equipment: Equipment[]
  materials: Material[]
  comparisonMeta: ComparisonSectionMeta
}

export function getServiceDetailContent(slug: string): ServiceDetailContent {
  const materials = [...(serviceMaterials[slug] ?? [])].sort(
    (a, b) => Number(Boolean(b.recommended)) - Number(Boolean(a.recommended)),
  )

  return {
    problems: serviceProblemSolutions[slug] ?? [],
    processSteps: serviceProcessSteps[slug] ?? defaultProcessSteps,
    benefits: serviceBenefits[slug] ?? [],
    equipment: serviceEquipment[slug] ?? [],
    materials,
    comparisonMeta: serviceComparisonMeta[slug] ?? defaultComparisonMeta,
  }
}

export const allServices: Service[] = [...services, ...hardscapeServices]

/** Shared groupings for the nav mega menu and /services directory. */
export const serviceNavGroups = [
  {
    key: 'landscaping',
    label: 'Landscaping',
    desc: 'Design, install & upkeep',
    slugs: [
      'landscape-design',
      'landscape-installation',
      'residential-landscaping',
      'landscape-maintenance',
      'preservation-restoration',
      'mulching',
    ],
  },
  {
    key: 'lawn-trees',
    label: 'Lawn & Trees',
    desc: 'Turf, trees & plantings',
    slugs: [
      'lawn-care',
      'sod-installation',
      'hydroseeding',
      'tree-service',
      'tree-planting',
      'shrub-installation',
    ],
  },
  {
    key: 'hardscaping',
    label: 'Hardscaping',
    desc: 'Patios, walls & features',
    slugs: [
      'paver-patio',
      'paver-driveway',
      'retaining-walls',
      'outdoor-living',
      'ponds-water-features',
      'rock-landscaping',
    ],
  },
  {
    key: 'site-work',
    label: 'Site Work',
    desc: 'Drainage, commercial & snow',
    slugs: [
      'drainage',
      'grading',
      'excavation',
      'commercial-landscaping',
      'snow-removal',
    ],
  },
] as const

export type ServiceNavGroupKey = (typeof serviceNavGroups)[number]['key']

export function getServicesForNavGroup(group: (typeof serviceNavGroups)[number]): Service[] {
  return group.slugs.flatMap((slug) => {
    const match = allServices.find((service) => service.slug === slug)
    return match ? [match] : []
  })
}

/** FAQ page order: design and install first, site prep and lawn care next, hardscape and seasonal last. */
export const faqPageServiceOrder: string[] = [
  'landscape-design',
  'landscape-installation',
  'residential-landscaping',
  'drainage',
  'grading',
  'excavation',
  'sod-installation',
  'hydroseeding',
  'lawn-care',
  'landscape-maintenance',
  'mulching',
  'tree-service',
  'tree-planting',
  'shrub-installation',
  'preservation-restoration',
  'rock-landscaping',
  'retaining-walls',
  'paver-patio',
  'paver-driveway',
  'outdoor-living',
  'ponds-water-features',
  'commercial-landscaping',
  'snow-removal',
]

export function getFaqPageServices(): Service[] {
  return faqPageServiceOrder
    .map((slug) => allServices.find((s) => s.slug === slug))
    .filter((service): service is Service => Boolean(service && serviceFaqs[service.slug]?.length))
}

export function getServiceBySlug(slug: string): Service | undefined {
  return allServices.find((s) => s.slug === slug)
}

export function getHardscapeServiceDetail(slug: string): Service | undefined {
  if (slug === 'ponds-water-features' || slug === 'paver-driveway') {
    return services.find((s) => s.slug === slug)
  }
  return hardscapeServices.find((s) => s.slug === slug)
}
