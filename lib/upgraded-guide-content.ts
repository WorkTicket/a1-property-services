/**
 * SEO recovery guide upgrades: merged useful topics from redirected articles,
 * A1-local detail, and explicit service CTAs. Applied over base blogBodies.
 */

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

export const upgradedGuideContent: Record<string, string[]> = {
  'best-plants-for-iowa-landscapes': [
    'Planting in Cedar Falls and Waterloo is a climate problem first. Hot humid summers, hard freezes, and heavy clay wipe out plants that look fine in a box-store display. The A1 team builds beds around species that take Black Hawk County weather — not a catalog wishlist — so you are not replacing half the bed every spring.',
    'Start with structure plants that hold the bed in winter: oak-compatible shrubs, serviceberry, ninebark, and evergreens sized for mature width. Then fill with perennials that sequence bloom — early bulbs, midsummer color, fall seed heads — so the yard is not bare from July to October. Match sun and shade honestly. A “part sun” tag on a west wall in Waterloo is full blast by 2 p.m.',
    'Iowa natives earn their keep. Coneflower, black-eyed Susan, little bluestem, switchgrass, and wild bergamot handle clay and drought once established. Drought-tolerant does not mean zero water the first year. New roots still need a soak schedule through the first summer. Shade under mature Cedar Falls street trees wants hosta, ferns, coral bells, and spring ephemerals — not full-sun perennials fighting for light.',
    'Perennial garden design fails when every plant is a one-off. Repeat masses so the bed reads from the street, leave room for mature spread, and keep a clear edge so grass does not crawl in. Cedar Falls weather swings from late frost to 90-degree weeks; plants with Iowa hardiness and decent drainage survive those swings better than tender imports.',
    'Gallery foundation and border beds show how we combine shrubs, perennials, and mulch on real lots. When you are ready to plant beds that match local conditions, use our Landscape Installation page for scope and a free on-site estimate. Call (319) 464-1889 — we typically respond within 24 hours.',
  ],
  'cedar-falls-outdoor-spaces': [
    'Outdoor living in Cedar Falls has a short season, so every square foot has to work. A patio that is too small for the furniture, a fire pit that smokes the kitchen window, or a kitchen without utilities roughed in wastes the warm months you actually get. The A1 crew designs outdoor rooms around how you cook, sit, and walk the yard — then builds them for Iowa freeze-thaw.',
    'Fire pits and outdoor fireplaces need clearances, a solid base, and a smoke plan relative to the house and neighbors. Gas lines and seating walls should be in the patio plan before the base is compacted. Outdoor kitchens need electric and drainage decided early; chasing utilities through a finished paver field is expensive and ugly.',
    'Pergolas and shade structures make July usable. Landscape lighting and walkway lights extend evenings and make steps safer after dark — plan low-voltage trenches while hardscape is open. Trends change. What lasts here is a compacted base, drainage away from the foundation, and furniture-scale space you can walk around without stubbing a toe on a tight edge.',
    'Browse Paver Patios and Outdoor Living Spaces gallery stories for materials and layouts we have already built. Ready to hire? Start on our Outdoor Living Spaces page, then call (319) 464-1889 for a walkthrough in Cedar Falls or Waterloo.',
  ],
  'evergreen-trees-iowa-screening': [
    'Privacy screening in Cedar Falls and Waterloo fails when a single row of arborvitae is jammed on the property line with no room for mature width. Ice storms and bagworms punish monoculture hedges. Layered screening — evergreen backbone plus deciduous fillers — looks better year-round and survives losing one plant without opening a hole you can drive a truck through.',
    'Pick species for height, width, and salt splash along streets. Leave utility setbacks and snow storage zones. A screen that blocks a neighbor also blocks wind and can trap moisture against a house if it is planted too tight to the foundation.',
    'Backyard privacy is not only trees. Fences, mixed shrubs, and grade changes all play a role. When trees are the right tool, plant them once at correct depth with mulch rings and a watering plan through the first two summers.',
    'For privacy plantings done right, use our Tree Planting service. Call (319) 464-1889 or request a quote with photos of the screen line and any overhead wires.',
  ],
  'flowering-shrubs-iowa': [
    'Flowering shrubs carry Cedar Falls and Waterloo yards from spring lilac to fall hydrangea color — if they are planted for mature size and pruned on the right calendar. Foundation beds that bury windows or scrape siding were planted for the nursery pot, not the ten-year plant.',
    'Hedge pruning timing matters. Spring bloomers get cut after they flower. Summer bloomers and most rejuvenation cuts happen in late winter while plants are dormant. Shearing everything into meatballs every May is how you remove next year’s buds and invite disease in dense interiors.',
    'Shrub Installation that lasts starts with a hole wider than the root ball, correct depth, and backfill that does not leave the plant in a clay bathtub. Mulch keeps moisture even; volcano mulch against stems causes rot. Foundation plantings need clear stems for snow and mower traffic.',
    'Foundation and hedge work is scoped on our Shrub Installation page. Call (319) 464-1889 for a bed plan on your Cedar Falls or Waterloo lot.',
  ],
  'french-drain-cost-iowa': [
    'French drain cost in Cedar Falls and Waterloo depends on trench length, depth, outlet location, and how much clay you are cutting. A short side-yard run with a clear outlet costs less than a long backyard system that has to cross utilities or climb to a legal discharge point. The number on a napkin without walking the grade during rain is a guess.',
    'What you are buying is a path for water: perforated pipe in washed gravel, fabric where it belongs, and an outlet that does not dump on a neighbor or the sidewalk. Skip the outlet and you built an expensive underground bathtub. Pair drains with regrading when surface falls still push water toward the foundation.',
    'On Cedar Falls and Waterloo lots, the A1 team starts with what the site is doing — water, shade, access — before recommending materials. Gallery hardscape projects show the same excavation discipline we use for drain trenches.',
    'If standing water is the problem, our Drainage Solutions page covers French drains, catch basins, and outlets sized for your lot. Call (319) 464-1889 — best visits are during or after rain.',
  ],
  'front-yard-landscaping-ideas': [
    'Front yards in Cedar Falls and Waterloo work when structure comes first: a walk that aims at the door, beds with a clean edge, and planting masses that read from the street. One-of-everything collections look busy up close and invisible from the curb.',
    'Boulders and rock beds suit Iowa when they are set into grade with proper base and edging — not dumped as a mulch substitute that cooks roots in July. Mulch versus rock is a maintenance choice. Mulch feeds soil and needs refresh. Rock stays put but collects debris and can heat beds against foundations.',
    'Design principles that hold up locally: keep sight lines to the entry, use repetition, and leave room for snow storage off the drive. Edging only stays sharp through freeze-thaw when it is set deep enough that frost does not spit it out every spring.',
    'Turn a sketch into a buildable plan on our Landscape Design page, then install with the same crew. Call (319) 464-1889 for a Cedar Falls or Waterloo front-yard estimate.',
  ],
  'hydroseeding-vs-sod-cedar-falls': [
    'Hydroseeding versus sod in Cedar Falls is a schedule and slope decision, not a moral one. Sod wins when you need instant cover before a closing, a party, or on a slope that would wash seed away. Hydroseeding wins on large new-construction pads when you can water and protect germination for a few weeks.',
    'Cost guides that quote only seed ignore clay prep. Without grading and a seedbed, either method fails. Sod still needs soil contact and watering; cheap sod on unprepared clay peels up like a rug. Hydroseed slurry needs consistent moisture — a July install without irrigation is a gamble.',
    'Sod Installation tips that matter here: staggered seams, rolled contact, and watering that keeps the pad moist without creating a swamp. Hydroseeding cost scales with square footage and access for the truck; steep or tight lots take more labor.',
    'Choosing between seed slurry and sod? Start with our Hydroseeding and Sod Installation pages for method and prep, then request a quote with lot size and slope notes. Call (319) 464-1889.',
  ],
  'iowa-landscaping-companies-comparison': [
    'Comparing landscaping companies in Cedar Falls and Waterloo is really comparing scope, not slogans. Ask who shows up on site, what base depth is in writing, how drainage is handled, and what the warranty covers. A truck and a trailer are easy to get. Standing behind a wall through Iowa freeze-thaw is harder.',
    'Prepare for the consultation with photos, a rough budget range, access notes, and what “done” looks like for you. Compare estimates line by line — excavation, base, materials, cleanup — not the bottom number alone. Verbal quotes and cash-only deposits are red flags.',
    'Common local mistakes: skipping drainage behind walls, planting for nursery size instead of mature size, and taking the lowest bid that omitted prep. DIY makes sense for mulch and small plantings. Structural walls, paver bases, and major grading are where professional work pays for itself the first winter they do not fail.',
    'Warranty terms should be written with the estimate. If something fails during coverage, you call and the crew comes back. That accountability is part of what you are hiring.',
    'If you want a local crew with clear written estimates, start at our landscaping services hub for the full hiring menu. Call (319) 464-1889 — we typically respond within 24 hours.',
  ],
  'iowa-soil-types-landscaping': [
    'Black Hawk County soil is mostly heavy clay that drains slowly and heaves with freeze-thaw. That is why patios need deep compacted bases, why planting holes need width more than depth, and why flat yards pond after spring storms. Treating clay like sandy loam is how projects fail.',
    'Amend planting beds where roots need air. For lawns, aeration and overseeding help more than dumping sand on the surface. For hardscape, remove soft clay to depth and replace with aggregate that drains. Guessing soil from a map is not enough — dig a test hole on your lot.',
    'On Cedar Falls and Waterloo lots, the A1 team starts with what the site is doing — water, shade, access — before recommending materials. Gallery projects show finished hardscape and beds from the same process.',
    'Clay and grade problems are solved on our Grading & Leveling and Drainage Solutions pages. Call (319) 464-1889 for a site walk in Cedar Falls or Waterloo.',
  ],
  'landscaping-costs-cedar-falls': [
    'Landscaping costs in Cedar Falls vary with scope more than zip code. A mulch refresh is hundreds. A full install with beds, drainage, and hardscape is thousands. Paver Patios and Retaining Walls are quoted by square footage of finished surface and face — base depth and access move the number as much as the paver style.',
    'Budget in phases: drainage and grade first, hardscape second, planting third. Design fees are separate from installation; a clear plan reduces change orders. Material comparisons matter — block versus stone, pavers versus concrete, mulch versus rock — because labor and longevity differ more than the pallet sticker.',
    'ROI shows up as usable yard, fewer repairs, and curb appeal. A cheap patio that skips base depth is not a bargain in local clay. Ask for line items so you can see what you are buying.',
    'For project ranges tied to real scope, use our landscaping services hub and request a free on-site estimate. Call (319) 464-1889.',
  ],
  'lawn-care-cedar-falls-iowa': [
    'Lawn Care & Mowing in Cedar Falls and Waterloo is a clay-and-climate program, not a national bag schedule. Cool-season grass wants to be cut high, fed in fall, and protected from crabgrass with timed pre-emergent — not scalped short because it looks neat for a weekend.',
    'Mow at three to four inches. Taller grass shades soil, slows weeds, and grows deeper roots for July dry spells. Clippings stay when they disappear into the canopy. Wet clumps get removed. Pre-emergent has to go down before soil temperatures sit around 55 degrees; miss that window and you chase grassy weeds all summer.',
    'Fertility is a spring-and-fall story. Fall applications rebuild roots. Summer nitrogen on heat-stressed turf invites disease. If the lawn is thin, core aeration and overseeding in fall beat another round of spray without diagnosing compaction.',
    'Commercial properties need the same agronomy on a tighter schedule. Snow Removal is a separate commercial contract — do not mix summer turf visits with storm dispatch.',
    'Want a written Lawn Care & Mowing plan? See our Lawn Care & Mowing service and call (319) 464-1889 to get on a Cedar Falls or Waterloo route.',
  ],
  'lawn-repair-spring-iowa': [
    'Spring lawn repair in Iowa is a sequence: clean up winter debris, mow high, hit pre-emergent on time, then fix bare spots after you know why they failed. Compaction, shade, dog traffic, and poor drainage each need a different fix. More seed on a clay pan just feeds the birds.',
    'Core aeration opens pore space in compacted clay so water and fertilizer reach roots. Overseeding after aeration thickens thin turf. Mowing tips that matter: never cut more than a third of the blade, keep blades sharp, and leave height at three to four inches all season.',
    'Disease identification saves money. Brown patch shows as circular tan areas in humid heat; dollar spot is smaller and different. Drought dormancy looks like death but often greens up with water and cooler nights. Treating dormancy like disease wastes product. Fertilization timing — light in spring, serious in fall — supports recovery better than weekly summer dumping.',
    'Grass seed for Iowa should be a cool-season mix matched to sun or shade. National “sun and shade” bags built for somewhere else underperform here. Weed control without height and fertility changes is a treadmill.',
    'Spring repair and season-long turf programs live on our Lawn Care & Mowing page. Call (319) 464-1889 before the pre-emergent window closes.',
  ],
  'mulch-types-comparison-iowa': [
    'Mulch choice in Cedar Falls and Waterloo is about soil and maintenance, not just color. Shredded hardwood breaks down and feeds beds. Dyed mulches fade and can shed color in heavy rain. Rock does not amend clay and can heat roots against foundations if it is overused as a “forever” fix.',
    'Two to three inches is the useful depth. Volcano piles against stems cause rot. Fresh mulch suppresses weeds and holds moisture through July dry stretches — that is the real benefit. How long mulch lasts depends on sun, traffic, and whether you fluff or replace each spring.',
    'Bed mulching after a cleanup gives you a uniform finish and a moisture buffer. Pair it with edging so grass does not invade. The A1 crew installs mulch as part of bed work and Landscape Maintenance — not as a one-time dump that leaves paper and weeds underneath.',
    'Bed refresh and mulch installs are scoped on our Mulching service. Call (319) 464-1889 for a Cedar Falls or Waterloo visit.',
  ],
  'perennial-flowers-iowa-gardens': [
    'Perennial gardens that last in Iowa are built for bloom sequence and clay, not a single May photo. Early bulbs, midsummer color, and fall structure keep beds working. Plants that need perfect drainage fail in flat clay without raised beds or amended planting zones.',
    'Divide crowded clumps in spring or fall. Cut back spent stems on a schedule that matches the species. Water new perennials through the first season; established natives need less once roots are down.',
    'On Cedar Falls and Waterloo lots, the A1 team starts with sun, water, and access before recommending a plant list. Gallery border beds show how we combine perennials with shrubs and mulch on real jobs.',
    'Perennial beds that match sun and clay start on our Landscape Installation page. Call (319) 464-1889 for a planting plan.',
  ],
  'snow-removal-contracts-cedar-falls': [
    'Commercial Snow Removal contracts in Cedar Falls and Waterloo should read like an operations plan, not a handshake. Spell out trigger depth, priority ranking, ice management, and which surfaces count — parking lots, entries, docks, dumpster pads, and ADA routes. Property managers who send site maps and opening times before November get clearer pricing.',
    'Storm dispatch follows the contract. Pre-treatment before ice events reduces bonding. Hand work still matters where plows cannot reach. One-off plowing after a blizzard is not a substitute for a seasonal plan when tenants and customers expect doors to open on time.',
    'The A1 crew maps access notes — gates, dumpsters, loading docks — before the first storm so the whole site opens, not just the front row of stalls. Commercial snow is what we contract; keep summer grounds maintenance on a separate schedule.',
    'Property managers: commercial contracts are quoted on our Snow Removal page. Send address, access notes, and opening requirements. Call (319) 464-1889.',
  ],
  'tree-diseases-iowa-identification': [
    'Tree problems in Cedar Falls and Waterloo often show as leaf spots, dieback, or fungal conks — but the fix depends on correct identification. Not every brown leaf is a death sentence. Drought stress, construction damage, and poor planting depth mimic disease.',
    'Watch for patterns: one side of the canopy, specific branch unions, or spreading across a species row. Photos from multiple angles help. When a tree is hazardous near targets, prioritize safety over saving wood.',
    'On Cedar Falls and Waterloo lots, the A1 team assesses what can be pruned, monitored, or removed. For large historic or high-risk trees near targets, we will tell you plainly when a certified arborist should weigh in before any cutting starts.',
    'Concerned about a tree on your property? Our Tree Service page covers pruning and removal options. Call (319) 464-1889 with photos.',
  ],
  'tree-planting-guide-cedar-falls': [
    'Tree Planting in Cedar Falls fails when the hole is a clay bathtub or the species cannot take wind, salt, and mature width next to a house. Dig wide, set the root flare at grade, backfill without air pockets, and mulch in a ring — not a volcano against the trunk.',
    'Spring and fall are the windows. Stake only when needed. Water deeply through the first two summers. Pick species for the space they will be in twenty years, not the size of the nursery pot.',
    'On Cedar Falls and Waterloo lots, the A1 team matches trees to utilities, sun, and soil. Right-tree, right-place planting is how you avoid cutting a tree off the house a decade later.',
    'Right-tree, right-place planting is on our Tree Planting page. Call (319) 464-1889 for species and placement on your lot.',
  ],
  'tree-removal-cedar-falls': [
    'Tree removal in Cedar Falls and Waterloo is a logistics job: drop zones, protection for roofs and wires, and cleanup that leaves the yard usable. Tight lots take more sectional dismantling. Storm damage gets prioritized when it is safe to work.',
    'Stump grinding is usually a separate line. Leaving a stump invites sprouts and complicates future grading or patio work. Cost depends on diameter, access for the grinder, and whether surface roots need chasing. Decide stump scope when you book removal so the yard is ready for seed, sod, or planting.',
    'Ask about haul-away, firewood options, and whether nearby plantings need protection. Written scope prevents surprises when the crane or chipper shows up.',
    'For removals, stump grinding, and cleanup, see our Tree Service page. Call (319) 464-1889 with access notes and photos.',
  ],
  'yard-grading-guide-iowa': [
    'Yard grading in Iowa is about where water goes after a storm. Flat-looking lots still push runoff toward basements when the fall is wrong. Cut and fill to shed water away from the foundation, then compact where lawns or hardscape will sit so the grade holds through freeze-thaw.',
    'Common drainage problems — side-yard torrents, soggy low spots, downspouts dumping at the slab — need different tools. Regrades fix surface falls. French drains and catch basins move subsurface and concentrated flow. Rain gardens help when you have space and the right soils; they are not a substitute for a pipe when the water table is the problem.',
    'Drainage cost depends on trench length, outlet location, and clay volume. Walk the property during rain when you can. Grading without an outlet just moves the puddle. Pair grade work with drainage when water lingers for days after storms.',
    'Standing water and bad falls are scoped on our Grading & Leveling and Drainage Solutions pages. Call (319) 464-1889 for a Cedar Falls or Waterloo site visit.',
  ],
  'seasonal-landscape-calendar': [
    'Iowa does not give you a gentle four-season brochure. Cedar Falls and Waterloo yards go from freeze to thaw, clay mud to July heat, then leaf drop and early ice. This calendar is how the A1 team times work so beds, lawns, and hardscape get the right care — not a weekend scramble after damage is done.',
    'Late winter and early spring: walk the property after melt. Note heaved pavers, leaning walls, and low spots that held ice. Clean beds once the ground is firm. Book spring cleanup and hardscape estimates early — Retaining Walls and patio schedules fill once the clay opens.',
    'Spring into early summer: plant, sod, hydroseed, and mulch while soil is workable. Drainage and grading belong here or in early fall so water has a path before the next wet stretch. Summer focuses on mowing height, deep watering, and weed control; pause excavation in saturated weeks.',
    'Fall is the best window for lawn repair, aeration, overseeding, and many plantings. Cut back spent perennials, mulch after soil cools, winterize irrigation and pumps before a hard freeze, and close water features correctly. Winter is for protection, planning next year’s hardscape, and locking commercial Snow Removal contracts before the first forecast.',
    'A contracted maintenance plan differs from DIY weekends: written frequency, spring and fall turnovers, and someone accountable when beds get away from you. Put the calendar on a crew schedule with our Landscape Maintenance service. Call (319) 464-1889 to plan spring and fall turnovers.',
  ],
}
