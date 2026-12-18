export type City = {
  slug: string
  name: string
  county: string
  population: string
  description: string
  isCedarValley: boolean
  heroEyebrow: string
  heroTitle: string
  heroSubtitle: string
  metaTitle: string
  metaDescription: string
  metaKeywords: string[]
  introHeading: string
  introBody: string[]
  introBody2: string[]
  servicesIntro: string
  uniqueContent: {
    heading: string
    body: string
  }
  faqs: { q: string; a: string }[]
}

export const cities: City[] = [
  {
    slug: 'cedar-falls',
    name: 'Cedar Falls',
    county: 'Black Hawk',
    population: '40,000+',
    description:
      'Retaining walls, paver patios, lawn care, and hardscaping services for Cedar Falls, IA homeowners.',
    isCedarValley: true,
    heroEyebrow: 'Cedar Falls, Iowa · 50613',
    heroTitle: 'Cedar Falls Service Area|Browse Local Work',
    heroSubtitle:
      'Browse services and neighborhoods we cover in Cedar Falls, then open a service or project page for scope, process, and quotes.',
    metaTitle: 'Cedar Falls Service Area | Walls, Patios & Lawns',
    metaDescription:
      'Browse A1 services in Cedar Falls, IA: walls, patios, lawn care, and hardscaping by neighborhood. Free quote: (319) 464-1889.',
    metaKeywords: [
      'cedar falls service area',
      'landscaping services cedar falls',
      'retaining wall cedar falls',
      'paver patio cedar falls',
      'paver driveway cedar falls',
      'lawn care cedar falls iowa',
      'hardscaping cedar falls',
      'tree service cedar falls',
      'college hill landscaping',
      'north cedar landscaping',
      'black hawk county landscaping',
    ],
    introHeading: 'Browse Services in Cedar Falls',
    introBody: [
      'This Cedar Falls hub is for coverage and browsing: jump into retaining walls on sloped lots, paver patios, weekly lawn care, commercial snow removal, and more. Each linked page covers Iowa winters, Black Hawk County soil, and how to request a quote.',
      'Real project proof lives in the gallery — hillside walls, timber replacements, raised patios, and water features built by the A1 team in 50613. Open a case study for materials and process, then come back here or to the landscaping services landing to hire.',
    ],
    introBody2: [
      'We are based in Cedar Falls and work College Hill, North Cedar, and South Cedar Falls regularly. For the hardscape and full-service hiring overview (process, projects, and FAQs), visit our landscaping services landing. For the company brand overview, start on the homepage.',
    ],
    servicesIntro:
      'Pick a service below for Cedar Falls details, or open the landscaping services landing for the full hardscape and install menu.',
    uniqueContent: {
      heading: 'Cedar Falls Neighborhoods We Know',
      body: 'Cedar Falls has its own character, from historic lots near the college to newer builds on the north end. We have worked across them. Use this page to find the right service for your street, then request a free quote. We typically respond within 24 hours.',
    },
    faqs: [
      {
        q: 'What services do you offer in Cedar Falls?',
        a: 'We offer retaining walls, paver patios, lawn care and mowing, tree service, landscape installation and maintenance, hydroseeding, ponds and water features, and snow removal for Cedar Falls residential and commercial properties. See our landscaping hub for the full company overview.',
      },
      {
        q: 'Can you fix drainage and flooding in a Cedar Falls yard?',
        a: 'Yes. We handle regrading, French drains, catch basins, and downspout drainage for Cedar Falls homes. If your yard ponds after rain or water runs toward the foundation, we will walk the lot and quote the right fix.',
      },
      {
        q: 'How much does a project cost in Cedar Falls?',
        a: 'Every project is different. We provide free on-site estimates for Cedar Falls properties. Call us or fill out our quote form and we will give you honest, upfront pricing within 24 hours.',
      },
      {
        q: 'Are you licensed and insured in Cedar Falls?',
        a: 'Yes. A1 Property Services is a fully licensed Iowa contractor with liability insurance. We serve all Cedar Falls neighborhoods including College Hill, North Cedar, and South Cedar Falls.',
      },
      {
        q: 'How do I schedule a consultation in Cedar Falls?',
        a: 'Call us at (319) 464-1889 or fill out our online quote form. We typically respond within 24 hours and will come to your Cedar Falls property to discuss your project in person.',
      },
    ],
  },
  {
    slug: 'waterloo',
    name: 'Waterloo',
    county: 'Black Hawk',
    population: '67,000+',
    description:
      'Professional landscaping, retaining walls, paver patios, and lawn care in Waterloo, IA.',
    isCedarValley: true,
    heroEyebrow: 'Waterloo, Iowa · Black Hawk County',
    heroTitle: 'Waterloo, IA Landscaping|Local Crew',
    heroSubtitle:
      'Landscaping, hardscaping, and lawn care for Waterloo homes and businesses, with a clear path to a free local quote.',
    metaTitle: 'Landscaping Company in Waterloo, IA | A1 Property Services',
    metaDescription:
      'Waterloo, IA landscaping company: walls, paver patios, lawn care & commercial sites. Free quote: (319) 464-1889.',
    metaKeywords: [
      'landscaping waterloo ia',
      'waterloo landscaping',
      'landscaping company waterloo',
      'waterloo landscaper',
      'landscaper waterloo iowa',
      'lawn care waterloo iowa',
      'retaining wall waterloo ia',
      'retaining wall contractors waterloo ia',
      'paver patio waterloo',
      'black hawk county landscaping',
    ],
    introHeading: 'Waterloo Landscaping for Homes and Businesses',
    introBody: [
      'Waterloo yards vary block by block. Older neighborhoods need careful tree and bed work under mature canopy. Newer developments need plantings, grade, and layout that fit the lot. We serve downtown Waterloo, the Crossroads corridor, and residential streets across Black Hawk County the same way: show up, price honestly, and build for Iowa clay and freeze-thaw.',
      'What homeowners and property managers ask for most: weekly lawn care that keeps edges sharp, retaining walls and paver work that survive freeze-thaw, drainage fixes for clay low spots, and commercial snow clearing that opens lots before tenants arrive. One local crew handles the menu — you are not juggling three vendors for summer grounds and winter storms.',
    ],
    introBody2: [
      'Residential lawns, commercial properties, retaining walls, paver patios, full yard installs, and seasonal lawn care in Waterloo, IA — plus commercial snow contracts for lots and entries. Crews are based minutes away in Cedar Falls, so we can walk your Waterloo property quickly. Spring hardscape schedules for walls, patios, and driveways fill early — start with our retaining wall, paver patio, or paver driveway pages, then request a free quote. We typically respond within 24 hours.',
    ],
    servicesIntro:
      'Choose a Waterloo service below for local details, or call (319) 464-1889 for a free on-site quote. Hardscape hiring pages for retaining walls, patios, and driveways are linked from the service cards.',
    uniqueContent: {
      heading: 'Reliable Landscaping Across Waterloo, Iowa',
      body: 'Tight lots near downtown, larger suburban yards, and commercial sites along the Crossroads corridor all need different access and scheduling. Hardscape gets proper base prep — see real Cedar Falls wall, patio, and driveway projects for how we build for Black Hawk County freeze-thaw, then book a Waterloo walkthrough. Beds get clean edges. You stay in the loop. If you searched for a Waterloo landscaper or lawn care in Waterloo, Iowa, this hub is the right starting point for coverage and quotes.',
    },
    faqs: [
      {
        q: 'Do you serve all of Waterloo, Iowa?',
        a: 'Yes. We serve all Waterloo neighborhoods and commercial areas including downtown Waterloo, the Crossroads area, and residential developments throughout the city and Black Hawk County.',
      },
      {
        q: 'Do you offer lawn care in Waterloo, Iowa?',
        a: 'Yes. Weekly and seasonal lawn care for Waterloo, IA homes and businesses: mowing, trimming, aeration, and weed control. Call (319) 464-1889 for a free estimate.',
      },
      {
        q: 'Do you install retaining walls in Waterloo?',
        a: 'Yes. We build retaining walls for Waterloo, IA properties with drainage and base prep for Black Hawk County clay and freeze-thaw. See our retaining wall hiring page for process and project proof, then call for a free on-site quote.',
      },
      {
        q: 'Do you install paver patios and driveways in Waterloo?',
        a: 'Yes. We install paver patios and vehicle-depth paver driveways for Waterloo lots with compacted bases built for Iowa freeze-thaw. Start on the patio or driveway hiring pages, then request a free spring estimate.',
      },
      {
        q: 'Can you fix a yard that floods after rain in Waterloo?',
        a: 'Yes. Standing water on Waterloo lots is usually clay, grade, or downspouts. We diagnose the cause and install grading, French drains, or catch basins as needed. Call (319) 464-1889 for a free look at the property.',
      },
      {
        q: 'Can you handle commercial landscaping in Waterloo?',
        a: 'Yes. We provide landscape maintenance, snow removal, and hardscaping for commercial properties in Waterloo. Contact us for a commercial quote.',
      },
      {
        q: 'Do you offer free estimates for Waterloo properties?',
        a: 'Yes. We provide free, no-obligation estimates for all Waterloo, Iowa properties. Call (319) 464-1889 or fill out our online form to schedule yours.',
      },
    ],
  },
  {
    slug: 'hudson',
    name: 'Hudson',
    county: 'Black Hawk',
    population: '2,200+',
    description:
      'Landscaping and lawn care in Hudson, IA. We keep Hudson properties looking sharp year-round.',
    isCedarValley: true,
    heroEyebrow: 'Hudson \u00b7 Iowa',
    heroTitle: 'Hudson Lawn Care|and Landscaping',
    heroSubtitle:
      'Hudson is growing fast, and we are right there with you. New construction landscaping, lawn establishment, and ongoing maintenance from a crew that is minutes away.',
    metaTitle: 'Landscaping in Hudson, IA | A1 Property Services',
    metaDescription:
      'Looking for landscaping in Hudson, IA? A1 Property Services handles retaining walls, paver patios, lawn care, tree service, and more. Free estimates.',
    metaKeywords: [
      'hudson ia landscaping',
      'hudson iowa lawn care',
      'landscaper hudson',
      'hudson retaining walls',
      'hudson tree service',
      'new construction landscaping hudson',
    ],
    introHeading: 'Hudson Landscapers That Show Up',
    introBody: [
      'Hudson has seen a lot of new construction over the last several years, and we have been there for a lot of it. Fresh lots need grading, seeding, and planting. Established homes need seasonal cleanups and tree work. We do both, and we do them a few minutes up the road.',
    ],
    introBody2: [
      'Our trucks roll from Cedar Falls through Hudson every week. Regular mowing, spring and fall cleanups, paver patios, retaining walls. If your yard needs attention, we can get eyes on it fast.',
    ],
    servicesIntro:
      'Landscaping and hardscaping services for Hudson homes, from new builds to longtime properties.',
    uniqueContent: {
      heading: 'The Hudson Crew',
      body: 'What sets us apart in Hudson is proximity. We are close enough that a quote visit or last-minute service call is never a big deal. Hudson homeowners also tend to be particular about their properties, which suits us fine\u2014we are picky too.',
    },
    faqs: [
      {
        q: 'Do you work on new construction homes in Hudson?',
        a: 'Yes. We do a lot of new construction landscaping in Hudson. Grading, seeding, hydroseeding, sod, and bed installation. Call us before the builder hands off the lot so we can get the yard established right away.',
      },
      {
        q: 'How far in advance do I need to book spring cleanups in Hudson?',
        a: 'March and April fill up quick. Reach out in late winter to secure your spot. Existing maintenance customers get priority scheduling.',
      },
      {
        q: 'My Hudson yard is mostly clay. Can you work with that?',
        a: 'We deal with Black Hawk County clay on every job. Proper grading, amended topsoil, and the right plant selection make all the difference. We will walk you through what works for your specific lot.',
      },
    ],
  },
  {
    slug: 'evansdale',
    name: 'Evansdale',
    county: 'Black Hawk',
    population: '4,500+',
    description:
      'Landscaping and property services for Evansdale, IA. Residential and commercial.',
    isCedarValley: true,
    heroEyebrow: 'Evansdale \u00b7 Iowa',
    heroTitle: 'Evansdale Property|Maintenance',
    heroSubtitle:
      'Lawn mowing, tree trimming, retaining walls, and snow removal for Evansdale homes and businesses. Free quotes.',
    metaTitle: 'Landscaping in Evansdale, IA | A1 Property Services',
    metaDescription:
      'Evansdale landscaping company. Lawn care, retaining walls, paver patios, tree service, and snow removal for Evansdale, Gilbertville, and Black Hawk County.',
    metaKeywords: [
      'evansdale landscaping',
      'evansdale lawn care',
      'evansdale retaining walls',
      'landscaping evansdale ia',
      'evansdale snow removal',
    ],
    introHeading: 'Evansdale Landscaping That Fits',
    introBody: [
      'Evansdale sits on the east side of the Waterloo metro along US-20, with Gilbertville next door. From our Cedar Falls shop it is a short run on regular Waterloo-area routes, so weekly mowing and hardscape quotes stay on a local schedule, not a special trip from out of county.',
    ],
    introBody2: [
      'Lots here are practical: established trees, modest slopes, and mixed residential and commercial frontage along the highway. Black Hawk County clay still holds water after storms. We handle that with grading, French drains, or a wall when the slope needs it.',
      'Commercial mowing, snow, and small hardscape jobs in Evansdale use the same equipment we run in Waterloo. If you need a patio or paver driveway, we spec a patio or vehicle base to match the use, not a one-size slab.',
    ],
    servicesIntro:
      'Full landscaping and hardscaping services for Evansdale properties.',
    uniqueContent: {
      heading: 'East Waterloo Metro, Local Route',
      body: 'Evansdale is close enough that a last-minute look at a wet yard is not a production. Highway-adjacent lots and quieter residential streets get the same written estimate and drainage-first approach. Straightforward work, fair pricing, done right.',
    },
    faqs: [
      {
        q: 'How far is Evansdale from your Cedar Falls shop?',
        a: 'Evansdale is on the east side of the Waterloo metro along US-20, next to Gilbertville. We fold it into regular Waterloo-area routes for mowing, snow, and hardscape estimates.',
      },
      {
        q: 'Do you offer weekly lawn mowing in Evansdale?',
        a: 'Yes. Weekly and biweekly mowing schedules are available. We handle trimming, blowing, and weed control as part of our maintenance plans.',
      },
      {
        q: 'Can you handle commercial properties in Evansdale?',
        a: 'We maintain commercial accounts in Evansdale. Mowing, pruning, snow removal, and general property upkeep. Call us for a commercial proposal.',
      },
      {
        q: 'My Evansdale lot holds water after rain. Can you fix that?',
        a: 'Yes. Clay and grade are the usual causes on this side of the metro. We look at downspouts, slope, and low spots, then quote regrading, a French drain, or a wall if the slope needs it.',
      },
    ],
  },
  {
    slug: 'waverly',
    name: 'Waverly',
    county: 'Bremer',
    population: '10,400+',
    description:
      'Full-service landscaping, retaining walls, and paver patios in Waverly, IA.',
    isCedarValley: true,
    heroEyebrow: 'Waverly \u00b7 Iowa',
    heroTitle: 'Waverly Landscaping|and Hardscaping',
    heroSubtitle:
      'Serving Waverly homeowners and businesses with full landscaping, hardscaping, lawn care, and snow removal.',
    metaTitle: 'Landscaping in Waverly, IA | A1 Property Services',
    metaDescription:
      'Waverly IA landscaping company. Retaining walls, paver patios, lawn care, tree service. Licensed and insured. Free estimates for Bremer County.',
    metaKeywords: [
      'waverly ia landscaping',
      'waverly retaining walls',
      'waverly paver patios',
      'lawn care waverly iowa',
      'landscaper waverly',
      'bremer county landscaping',
    ],
    introHeading: 'Landscaping across Waverly',
    introBody: [
      'Waverly has a mix of older historic homes near downtown and newer developments pushing out toward the edges of town. We work in both. Retaining walls are common on the sloped lots near the river. Paver patios are popular in the newer neighborhoods. Lawn care is something almost every homeowner needs.',
    ],
    introBody2: [
      'We are based in Cedar Falls but run routes to Waverly multiple times a week during the growing season. That means we can get a crew on your property without long lead times.',
    ],
    servicesIntro:
      'Residential and commercial landscaping services for Waverly and Bremer County.',
    uniqueContent: {
      heading: 'A1 in Waverly',
      body: 'Waverly is big enough to have its own character and growing fast enough to keep us busy. We treat every job there the same way: assess the site, give a clear price, do the work, and make sure you are happy before we roll out.',
    },
    faqs: [
      {
        q: 'Do you install retaining walls on sloped Waverly lots?',
        a: 'Yes. We build segmental retaining walls using Keystone and Versa-Lok systems. We handle drainage behind the wall so you do not get water issues down the road.',
      },
      {
        q: 'What is the best time to seed a new lawn in Waverly?',
        a: 'Late summer to early fall is ideal for cool-season grasses in Bremer County. Spring is second best. We also offer hydroseeding for larger areas.',
      },
      {
        q: 'Do you serve all of Waverly?',
        a: 'Yes. Downtown, the historic district, the developments on the north and south ends, and commercial properties throughout the city.',
      },
    ],
  },
  {
    slug: 'denver',
    name: 'Denver',
    county: 'Bremer',
    population: '1,900+',
    description:
      'Lawn care, landscaping, and hardscaping for Denver, IA. Small town, solid work.',
    isCedarValley: true,
    heroEyebrow: 'Denver \u00b7 Iowa',
    heroTitle: 'Denver Landscaping|and Maintenance',
    heroSubtitle:
      'Denver homeowners trust us for lawn mowing, retaining walls, paver patios, and tree service. Free estimates.',
    metaTitle: 'Landscaping in Denver, IA | A1 Property Services',
    metaDescription:
      'Denver IA landscaping. Retaining walls, paver patios, lawn care, tree service, and property maintenance. Free estimates for Denver and Bremer County.',
    metaKeywords: [
      'denver ia landscaping',
      'denver iowa lawn care',
      'denver retaining walls',
      'denver tree service',
      'landscaper denver ia',
    ],
    introHeading: 'Denver Landscaping. No Detours.',
    introBody: [
      'Denver is in Bremer County on US-63, between Cedar Falls and Waverly, so we already pass through on north-route days during the growing season.',
    ],
    introBody2: [
      'Town lots and nearby acreages both show up on our Denver schedule: weekly mowing, tree work, and hardscape. Need a retaining wall replaced, a patio put in, or someone reliable to keep the grass cut? We can help.',
      'Bremer County freeze-thaw is the same Iowa problem we build for in Black Hawk County. Walls still get gravel backfill and drain pipe. Pavers still sit on a compacted base. If a wall in Denver is bowing, we tear out the failed courses and rebuild the base rather than stacking new block on a failed footer.',
    ],
    servicesIntro:
      'Professional landscaping and hardscaping services for Denver homeowners.',
    uniqueContent: {
      heading: 'US-63 Between Cedar Falls and Waverly',
      body: 'Denver is the kind of town where people know each other, and your yard is part of your reputation. We hold the work to the same standard as our biggest Cedar Falls projects because word travels fast. Good materials, proper installation, crews that care about the finished look. A quote visit is never a production.',
    },
    faqs: [
      {
        q: 'Do you come to Denver for small jobs?',
        a: 'Yes. If it is yard work, we do it. Mowing, trimming, mulching, seeding, tree trimming. No job is too small if it is in our service area.',
      },
      {
        q: 'My retaining wall in Denver is bowing. Can you replace it?',
        a: 'We can. We tear out failing walls, prep the base properly, and install a new segmental block wall that will handle freeze-thaw cycles without shifting. Natural stone is a premium option if you want that face.',
      },
      {
        q: 'How do I get on the schedule in Denver?',
        a: 'Call (319) 464-1889 or fill out our online quote form. We will get back to you within 24 hours.',
      },
    ],
  },
  {
    slug: 'jesup',
    name: 'Jesup',
    county: 'Buchanan',
    population: '2,900+',
    description:
      'Landscaping, hardscaping, and lawn care in Jesup, IA, and Buchanan County.',
    isCedarValley: true,
    heroEyebrow: 'Jesup \u00b7 Iowa',
    heroTitle: 'Jesup Landscaping|Services',
    heroSubtitle:
      'Lawn maintenance, retaining walls, paver patios, and tree service for Jesup homes and businesses.',
    metaTitle: 'Landscaping in Jesup, IA | A1 Property Services',
    metaDescription:
      'Jesup IA landscaping. Retaining walls, paver patios, lawn care, tree service, and snow removal. Free estimates for Jesup and Buchanan County properties.',
    metaKeywords: [
      'jesup ia landscaping',
      'jesup lawn care',
      'jesup retaining wall',
      'landscaper jesup',
      'jesup tree service',
      'buchanan county landscaping',
    ],
    introHeading: 'Jesup Landscaping, Buchanan County',
    introBody: [
      'Jesup sits on the Black Hawk–Buchanan county line along US-20, east of Cedar Falls. Homeowners here get the same crew, pricing approach, and freeze-thaw specs we use in Black Hawk County, not a watered-down out-of-area visit.',
    ],
    introBody2: [
      'Larger lots and farmstead edges are common. That can mean more lawn, longer drainage runs, and equipment access that is actually easier than a tight Waterloo side yard. We still check clay, tile, and where water goes after a storm before we recommend a wall or patio.',
      'We have done everything in Jesup from full yard installations to simple weekly mowing. Drainage after heavy rain is a frequent call: French drains, downspout extensions, and regrading are regular fixes on this side of the county line.',
    ],
    servicesIntro:
      'Complete landscaping and hardscaping services for Jesup homes and businesses.',
    uniqueContent: {
      heading: 'US-20 East, Buchanan County Line',
      body: 'Jesup is a crossroads town, and we have covered it for years on referral. We lay out what needs to happen, quote it honestly, and deliver on schedule. If you are comparing a Cedar Falls contractor to someone further east, we will walk the property and tell you what the clay and the access actually do to the number.',
    },
    faqs: [
      {
        q: 'How long have you been working in Jesup?',
        a: 'We have served Jesup for over a decade. Many of our clients there are referrals from neighbors who have used us for years.',
      },
      {
        q: 'Do you do drainage work in Jesup?',
        a: 'Yes. Jesup properties can have drainage issues after heavy rain. French drains, downspout extensions, and grading corrections are common fixes we handle regularly.',
      },
      {
        q: 'Can you quote a paver patio in Jesup?',
        a: 'Absolutely. Call us or fill out the form and we will come measure the space, discuss material options, and give you a firm price.',
      },
    ],
  },
  {
    slug: 'parkersburg',
    name: 'Parkersburg',
    county: 'Butler',
    population: '2,000+',
    description:
      'Landscaping, retaining walls, and lawn care in Parkersburg, IA. Built Butler County tough.',
    isCedarValley: true,
    heroEyebrow: 'Parkersburg \u00b7 Iowa',
    heroTitle: 'Parkersburg Landscaping|Done Right',
    heroSubtitle:
      'Retaining walls, paver patios, lawn care, and property maintenance for Parkersburg and Butler County.',
    metaTitle: 'Landscaping in Parkersburg, IA | A1 Property Services',
    metaDescription:
      'Parkersburg IA landscaping. Retaining walls, paver patios, lawn care, tree service, and more. Serving Parkersburg and Butler County. Free estimates.',
    metaKeywords: [
      'parkersburg landscaping',
      'parkersburg ia lawn care',
      'parkersburg retaining wall',
      'butler county landscaping',
      'landscaper parkersburg',
    ],
    introHeading: 'Landscaping for Parkersburg Properties',
    introBody: [
      'Parkersburg is a community that knows the value of solid work. After everything this town has rebuilt, homeowners here do not settle for less than what lasts. That is exactly the kind of work we do. Retaining walls with proper drainage, patios on compacted base, and trees planted to thrive in Butler County soil.',
    ],
    introBody2: [
      'We serve Parkersburg year-round. Mowing and maintenance through the summer, leaf cleanup in the fall, snow removal in the winter, and new installations in the spring.',
    ],
    servicesIntro:
      'Full landscaping and hardscaping services for Parkersburg homeowners.',
    uniqueContent: {
      heading: 'Work That Holds Up',
      body: 'Parkersburg residents do not have time for callbacks or shoddy work. Neither do we. We build hardscapes that survive freeze-thaw cycles, install plants suited to the local climate, and keep properties looking clean and professional all year.',
    },
    faqs: [
      {
        q: 'Do you do snow removal in Parkersburg?',
        a: 'Yes. We provide commercial snow clearing for parking lots, entries, and walkways in Parkersburg on seasonal contracts.',
      },
      {
        q: 'What kind of retaining walls do you install?',
        a: 'We install segmental retaining wall blocks that interlock and handle heavy loads. Clean, straight lines with drainage aggregate behind the wall.',
      },
      {
        q: 'How do I start a landscaping project in Parkersburg?',
        a: 'Call (319) 464-1889 or submit the online form. We will come take a look, talk through your options, and give you a written estimate.',
      },
    ],
  },
  {
    slug: 'la-porte-city',
    name: 'La Porte City',
    county: 'Black Hawk',
    population: '2,200+',
    description:
      'Landscaping, lawn care, and hardscaping in La Porte City, IA. Quality work, fair price.',
    isCedarValley: true,
    heroEyebrow: 'La Porte City \u00b7 Iowa',
    heroTitle: 'La Porte City|Landscaping Services',
    heroSubtitle:
      'Lawn care, retaining walls, paver patios, and tree service for La Porte City homeowners.',
    metaTitle: 'Landscaping in La Porte City, IA | A1 Property Services',
    metaDescription:
      'La Porte City IA landscaping. Retaining walls, paver patios, lawn care, tree service, and snow removal. Free estimates for La Porte City properties.',
    metaKeywords: [
      'la porte city landscaping',
      'la porte city lawn care',
      'la porte city retaining walls',
      'landscaper la porte city',
      'la porte city ia landscaping',
    ],
    introHeading: 'La Porte City Landscaping You Can Count On',
    introBody: [
      'La Porte City sits in southern Black Hawk County on the Cedar River, south of Waterloo. River-adjacent lots and older downtown streets along Main Street have their own drainage and access quirks. We plan around them instead of copying a Cedar Falls layout.',
    ],
    introBody2: [
      'Sloped yards toward the river, clay that stays wet after spring rain, and established trees on older lots are common here. Retaining walls, regrading, and paver work all start with how water leaves the property.',
      'We run seasonal routes through La Porte City for mowing and maintenance. New walls, patios, and tree work get scheduled as dedicated crew days so you are not waiting on leftover time from Waterloo.',
    ],
    servicesIntro:
      'Full landscaping and hardscaping services for La Porte City homeowners.',
    uniqueContent: {
      heading: 'Cedar River Town, Black Hawk County Crew',
      body: 'La Porte City homeowners want a contractor who will actually show up from Cedar Falls. We do. The river and the clay change how we grade and where we outlet a drain. We walk the property with you, explain what we recommend and why, then deliver it on time and on budget.',
    },
    faqs: [
      {
        q: 'Do you provide hydroseeding in La Porte City?',
        a: 'Yes. Hydroseeding is a great option for establishing new lawns on larger lots. We can do it in La Porte City as part of a full yard install or on its own.',
      },
      {
        q: 'How far in advance do I need to book?',
        a: 'Spring and fall book up quickly. We recommend reaching out early. Give us a call at (319) 464-1889 and we will get you on the schedule.',
      },
      {
        q: 'Do you offer free estimates in La Porte City?',
        a: 'Yes. We provide free, no-obligation estimates for all La Porte City properties. Contact us to schedule yours.',
      },
    ],
  },
  {
    slug: 'dike',
    name: 'Dike',
    county: 'Grundy',
    population: '1,300+',
    description:
      'Lawn care, landscaping, and hardscaping for Dike, IA, and Grundy County.',
    isCedarValley: true,
    heroEyebrow: 'Dike \u00b7 Iowa',
    heroTitle: 'Dike Landscaping|and Lawn Care',
    heroSubtitle:
      'Retaining walls, paver patios, mowing, and seasonal maintenance for Dike homeowners.',
    metaTitle: 'Landscaping in Dike, IA | A1 Property Services',
    metaDescription:
      'Dike IA landscaping. Retaining walls, paver patios, lawn care, tree service, and more. Serving Grundy County. Free estimates.',
    metaKeywords: [
      'dike ia landscaping',
      'dike lawn care',
      'dike retaining walls',
      'grundy county landscaping',
      'landscaper dike',
    ],
    introHeading: 'Dike Landscaping from Cedar Falls',
    introBody: [
      'Dike homeowners want their yards looking good without having to chase contractors. We make it easy. One call gets you on the schedule for mowing, trimming, seasonal cleanups, or a full hardscape project. We handle the details so you do not have to.',
    ],
    introBody2: [
      'Grundy County soil is different from Black Hawk, and we account for that in every job we do there. Proper amendments, the right plants, and base prep that holds up.',
    ],
    servicesIntro:
      'Complete landscaping and hardscaping services for Dike and Grundy County.',
    uniqueContent: {
      heading: 'Professional Landscaping in Dike',
      body: 'Dike may be one of the smaller communities we serve, but the work we do there gets the same attention as our biggest projects. Good work is good work, no matter the zip code.',
    },
    faqs: [
      {
        q: 'Do you travel to Dike from Cedar Falls?',
        a: 'Yes. We cover Grundy County as part of our regular service area from Cedar Falls. Dike sits west of town toward US-20, and we run routes there weekly.',
      },
      {
        q: 'What is the most common project you do in Dike?',
        a: 'Lawn maintenance is the most frequent, but we also do a lot of retaining wall and patio work for Dike homeowners looking to upgrade their outdoor space.',
      },
      {
        q: 'How can I get a quote for my Dike property?',
        a: 'Call us at (319) 464-1889 or fill out our online form. We provide free estimates for Dike properties.',
      },
    ],
  },
  {
    slug: 'elk-run-heights',
    name: 'Elk Run Heights',
    county: 'Black Hawk',
    population: '1,200+',
    description:
      'Landscaping and property maintenance for Elk Run Heights, IA. Quick, local, reliable.',
    isCedarValley: true,
    heroEyebrow: 'Elk Run Heights \u00b7 Iowa',
    heroTitle: 'Elk Run Heights|Property Services',
    heroSubtitle:
      'Mowing, tree work, retaining walls, and snow removal for Elk Run Heights. Free estimates.',
    metaTitle: 'Landscaping in Elk Run Heights, IA | A1 Property Services',
    metaDescription:
      'Elk Run Heights IA landscaping. Lawn care, retaining walls, tree service, and snow removal. Free estimates for Elk Run Heights properties.',
    metaKeywords: [
      'elk run heights landscaping',
      'elk run heights lawn care',
      'elk run heights retaining walls',
      'landscaper elk run heights',
      'elk run heights snow removal',
    ],
    introHeading: 'Elk Run Heights Landscaping, Local Crew',
    introBody: [
      'Elk Run Heights sits on the US-20 corridor just east of Waterloo, next to Evansdale. Estimates and crew days fold into regular Waterloo-area routes. Lots mix quiet residential streets with highway-adjacent commercial frontage, and both get the same drainage-first approach we use on Black Hawk County clay.',
    ],
    introBody2: [
      'Because the city is small and right off the highway, we fold Elk Run Heights into regular Waterloo-area routes for mowing, snow, and hardscape. If your lot sheds water toward a neighbor or the highway ditch, we will look at grade and downspouts before we talk plantings or pavers.',
      'Common requests here are weekly mowing, tree work around overhead lines near the highway, and retaining walls or patios on compact lots. We quote from the property, not from a template copied off another city page.',
    ],
    servicesIntro:
      'Professional landscaping and hardscaping services for Elk Run Heights properties.',
    uniqueContent: {
      heading: 'Close to Waterloo, Served from Cedar Falls',
      body: 'Elk Run Heights is easy to miss on a map and easy to reach from 503 Bergstrom Blvd. We treat it as part of the Waterloo metro service area, not a special trip. Clay soil and freeze-thaw are the same problem as the rest of Black Hawk County; the difference is access and lot size. We plan material staging so a small street still gets a proper base on walls and pavers.',
    },
    faqs: [
      {
        q: 'How far is Elk Run Heights from your Cedar Falls shop?',
        a: 'Elk Run Heights is east of Waterloo on the US-20 corridor, next to Evansdale. We include it on regular metro routes from our Cedar Falls shop.',
      },
      {
        q: 'What services do you offer in Elk Run Heights?',
        a: 'Retaining walls, paver patios, paver driveways, lawn care and mowing, tree service, landscape installation and maintenance, hydroseeding, and snow removal for Elk Run Heights homes and highway-adjacent commercial lots.',
      },
      {
        q: 'Can you fix drainage on a compact Elk Run Heights lot?',
        a: 'Yes. Small lots next to the highway often send water toward a neighbor or the ditch. We look at grade, downspouts, and clay before quoting a French drain, regrade, or wall.',
      },
      {
        q: 'How do I schedule service in Elk Run Heights?',
        a: 'Call us at (319) 464-1889 or fill out our online form. We provide free estimates for Elk Run Heights properties and typically respond within 24 hours.',
      },
    ],
  },
  {
    slug: 'dunkerton',
    name: 'Dunkerton',
    county: 'Black Hawk',
    population: '1,000+',
    description:
      'Landscaping, lawn care, and hardscaping in Dunkerton, IA. Small town, big results.',
    isCedarValley: true,
    heroEyebrow: 'Dunkerton \u00b7 Iowa',
    heroTitle: 'Dunkerton Property|Services',
    heroSubtitle:
      'Lawn care, retaining walls, paver patios, and snow removal for Dunkerton homeowners.',
    metaTitle: 'Landscaping in Dunkerton, IA | A1 Property Services',
    metaDescription:
      'Dunkerton IA landscaping. Retaining walls, lawn care, tree service, paver patios, and snow removal. Free estimates for Dunkerton and Black Hawk County.',
    metaKeywords: [
      'dunkerton landscaping',
      'dunkerton lawn care',
      'dunkerton retaining walls',
      'landscaper dunkerton',
      'dunkerton ia landscaping',
    ],
    introHeading: 'Dunkerton Landscaping, No Runaround',
    introBody: [
      'Dunkerton sits in northeast Black Hawk County along Iowa Highway 281. Properties here are often larger than in-town Waterloo lots, with more open wind, farmstead edges, and clay that holds water in low corners after a heavy rain.',
    ],
    introBody2: [
      'We cover Dunkerton on regular Black Hawk County routes: mowing through the growing season, snow in winter, and hardscape installs when you are ready for a wall or patio. Rural access is usually easier for equipment than a tight College Hill driveway, which can keep install days cleaner.',
      'If your Dunkerton yard ponds after storms or a wall is leaning, we will walk the grade and quote a segmental block replacement built for freeze-thaw, not a decorative stack. Same quality and fair pricing whether it is a weekly mow or a full yard redo.',
    ],
    servicesIntro:
      'Complete landscaping and hardscaping services for Dunkerton homes.',
    uniqueContent: {
      heading: 'Northeast Black Hawk County, Same Crew Standard',
      body: 'Dunkerton is a small town with larger lots. That means more lawn to keep, more room for a patio, and sometimes longer drainage runs to a ditch or tile. We are based in Cedar Falls and treat Dunkerton as in-area work. Fair pricing, written estimates, and walls and pavers with a real base: the same spec we use in town.',
    },
    faqs: [
      {
        q: 'How far is Dunkerton from Cedar Falls?',
        a: 'Dunkerton is northeast of Waterloo on Iowa Highway 281. We cover it as part of our regular Black Hawk County service area from Cedar Falls.',
      },
      {
        q: 'What landscaping services do you offer in Dunkerton?',
        a: 'Retaining walls, paver patios, lawn care and mowing, tree service, landscape installation and maintenance, hydroseeding, and snow removal. Larger lots are a good fit for hydroseeding and full installs.',
      },
      {
        q: 'Can you handle drainage on a larger Dunkerton lot?',
        a: 'Yes. Open lots often need a longer run to a ditch or tile instead of a tight urban catch basin. We walk the grade after a storm pattern and quote French drains, downspout extensions, or regrading as needed.',
      },
      {
        q: 'How do I get a free estimate in Dunkerton?',
        a: 'Call us at (319) 464-1889 or fill out our online quote form. We provide free estimates for all Dunkerton properties.',
      },
    ],
  },
]

export function getCityBySlug(slug: string): City | undefined {
  return cities.find((c) => c.slug === slug)
}

export type CityServicePageCopy = {
  title: string
  description: string
  heading: string
  paragraphs: string[]
  relatedHref?: string
  relatedLabel?: string
}

/** Authored local proof for SEO-recovery keep list (url-actions.csv). */
const cityServicePageCopy: Record<string, CityServicePageCopy> = {
  'cedar-falls/drainage': {
    title: 'Drainage Solutions in Cedar Falls, IA',
    description:
      'French drains, regrading, and downspout fixes for Cedar Falls clay yards. Real A1 process from site walk to outlet. Call (319) 464-1889.',
    heading: 'Cedar Falls Drainage That Moves Water Off Clay',
    relatedHref: '/services/drainage',
    relatedLabel: 'drainage service overview',
    paragraphs: [
      'Cedar Falls lots on clay hold water after spring storms — College Hill shade, North Cedar low spots, and side yards that stay soft into May. The A1 team walks the property during or right after rain so we see the path water actually takes, then scopes French drains, catch basins, or regrades that outlet safely away from the foundation.',
      'The proof is the process: locate utilities, dig to a stable trench, gravel and perforated pipe, and an outlet that does not dump on a neighbor. Verified hardscape and grading projects live in the gallery — same excavation discipline we bring to drain trenches on Cedar Falls lots.',
      'Call (319) 464-1889 or request a quote. Bring photos of standing water if you can — we typically respond within 24 hours.',
    ],
  },
  'cedar-falls/excavation': {
    title: 'Excavation in Cedar Falls, IA',
    description:
      'Site excavation and spoil handling for Cedar Falls patios, walls, and drainage. Licensed crew, clear scope. Call (319) 464-1889.',
    heading: 'Cedar Falls Excavation for Hardscape and Drainage',
    relatedHref: '/services/excavation',
    relatedLabel: 'excavation service overview',
    paragraphs: [
      'Most Cedar Falls hardscape starts with dirt. Patios, retaining walls, and French drains need clean cuts in clay that does not forgive a shallow base. Our crew excavates to the depth the design needs, stages spoil so your drive stays usable, and preps the pad for compacted aggregate — the same sequence you see behind our gallery wall and patio after photos.',
      'This page is for homeowners and builders who need excavation scoped with the finish work, not a mystery dirt pile. We call locates, protect trees and utilities we can see, and haul what you do not want left on site.',
      'Call (319) 464-1889 for an on-site estimate. We will walk grades and access before quoting.',
    ],
  },
  'cedar-falls/grading': {
    title: 'Yard Grading in Cedar Falls, IA',
    description:
      'Laser-aided grading for Cedar Falls yards that pond near the house. Positive drainage without guessing. Call (319) 464-1889.',
    heading: 'Cedar Falls Grading for Positive Drainage',
    relatedHref: '/services/grading',
    relatedLabel: 'grading service overview',
    paragraphs: [
      'Flat-looking Cedar Falls yards still push water toward basements when the fall is wrong. We cut and fill so finish grades shed away from the foundation, then compact where lawns or hardscape will sit. Gallery wall and patio projects in town start with this step even when the photo only shows the finished face.',
      'If standing water is the complaint, grading and drainage often travel together. We will tell you honestly when a French drain is needed versus a simple regrade.',
      'Request a free quote or call (319) 464-1889. Best visits are during or after rain so the problem is visible.',
    ],
  },
  'waterloo/drainage': {
    title: 'Drainage Solutions in Waterloo, IA',
    description:
      'Waterloo drainage for wet yards and foundation runoff: French drains, catch basins, and regrades. Call (319) 464-1889.',
    heading: 'Waterloo Drainage Built for Clay and Storm Surges',
    relatedHref: '/services/drainage',
    relatedLabel: 'drainage service overview',
    paragraphs: [
      'Waterloo’s clay and older neighborhoods create classic wet-yard patterns: water trapped along garage side yards, alley runoff, and low rear lots. From Cedar Falls we serve Waterloo with the same drainage sequence — diagnose during rain when possible, then pipe and grade to a real outlet.',
      'We document drainage scope in the written estimate — trench length, outlet, and access — and you can browse gallery hardscape for the same excavation and base discipline we use on Waterloo lots.',
      'Call (319) 464-1889 or request a quote with your address and photos of the wet area.',
    ],
  },
  'waterloo/grading': {
    title: 'Yard Grading in Waterloo, IA',
    description:
      'Yard grading in Waterloo to move water off foundations and level pads for lawns or patios. Call (319) 464-1889.',
    heading: 'Waterloo Grading That Holds Through Freeze-Thaw',
    relatedHref: '/services/grading',
    relatedLabel: 'grading service overview',
    paragraphs: [
      'Waterloo lots settle and leave low spots that kill grass and feed basements. Our grading work uses compacted fill and finish falls that match how you will use the yard — lawn, patio pad, or driveway approach.',
      'Pair grading with drainage when subsurface water is the real issue. We scope both on one visit so you are not hiring twice.',
      'Call (319) 464-1889 for a Waterloo site walk.',
    ],
  },
  'waterloo/outdoor-living': {
    title: 'Outdoor Living in Waterloo, IA',
    description:
      'Paver patios, fire features, and outdoor living spaces for Waterloo homes, built for Iowa winters. Call (319) 464-1889.',
    heading: 'Outdoor Living Spaces for Waterloo Yards',
    relatedHref: '/services/outdoor-living',
    relatedLabel: 'outdoor living overview',
    paragraphs: [
      'Outdoor living in Waterloo means a patio you can use in the short Iowa season — deep base, real edge restraint, and drainage so the surface does not heave. Browse our Cedar Falls paver patio gallery stories for materials and process; we build the same way for Waterloo lots.',
      'Fire pits, seat walls, and lighting get planned with the patio so utilities and footings are not afterthoughts.',
      'Call (319) 464-1889 or request a quote. Bring inspiration photos and how you cook or sit outside.',
    ],
  },
  'waterloo/tree-service': {
    title: 'Tree Service in Waterloo, IA',
    description:
      'Tree pruning, removal, and storm cleanup for Waterloo properties from the A1 Cedar Falls crew. Call (319) 464-1889.',
    heading: 'Tree Service for Waterloo Properties',
    relatedHref: '/services/tree-service',
    relatedLabel: 'tree service overview',
    paragraphs: [
      'Waterloo’s mature street trees and backyard specimens need pruning that respects structure and power lines. The A1 team handles pruning, removals, and cleanup with insurance and a clear drop zone plan for tight lots.',
      'For large or historic trees near homes and lines, we will tell you plainly when a certified arborist should weigh in before cutting starts. Safety and a clean drop plan come first.',
      'Call (319) 464-1889 with photos of the tree and access notes.',
    ],
  },
  'waterloo/tree-planting': {
    title: 'Tree Planting in Waterloo, IA',
    description:
      'Right-tree, right-place planting for Waterloo yards: species that handle Iowa winters and clay. Call (319) 464-1889.',
    heading: 'Tree Planting for Waterloo Yards',
    relatedHref: '/services/tree-planting',
    relatedLabel: 'tree planting overview',
    paragraphs: [
      'New Waterloo plantings fail when the hole is a clay bathtub or the species cannot take salt and wind. We plant with proper depth, backfill, mulch rings, and staking only when needed — timed for spring or fall.',
      'Ask about species that match your sun, utilities, and mature width so you are not cutting a tree off the house in ten years.',
      'Call (319) 464-1889 to schedule a planting plan.',
    ],
  },
  'hudson/lawn-care': {
    title: 'Lawn Care in Hudson, IA',
    description:
      'Hudson lawn care from the Cedar Falls A1 crew: mowing height, weed timing, and fall fertility for clay. Call (319) 464-1889.',
    heading: 'Hudson Lawn Care on a Local Route',
    relatedHref: '/services/lawn-care',
    relatedLabel: 'lawn care program',
    paragraphs: [
      'Hudson sits close enough that we run it with our Black Hawk County mowing routes. Cool-season grass, clay compaction, and crabgrass timing are the same problems as Cedar Falls — we mow high, aerate in fall, and quote after we see the lot.',
      'Browse gallery lawn after shots for the finish quality we deliver. Your estimate covers your square footage and obstacles — not a one-size route price.',
      'Call (319) 464-1889 to get on the Hudson route.',
    ],
  },
  'evansdale/snow-removal': {
    title: 'Commercial Snow Removal in Evansdale, IA',
    description:
      'Commercial snow removal for Evansdale lots, entries, and walkways on seasonal contract. Call (319) 464-1889.',
    heading: 'Evansdale Commercial Snow Removal',
    relatedHref: '/services/snow-removal',
    relatedLabel: 'commercial snow contracts',
    paragraphs: [
      'Evansdale commercial sites need predictable opening times after Iowa storms. A1 provides contracted commercial snow removal — parking lots, entries, and walkways — with priority routing from our Cedar Falls shop.',
      'Send address, access notes, and which surfaces must be clear by opening. We quote seasonal commercial contracts before the first storm.',
      'Call (319) 464-1889 or request a commercial quote online.',
    ],
  },
  'evansdale/grading': {
    title: 'Yard Grading in Evansdale, IA',
    description:
      'Evansdale yard grading to fix ponding and prep pads for lawn or hardscape. Call (319) 464-1889.',
    heading: 'Evansdale Grading and Drainage Prep',
    relatedHref: '/services/grading',
    relatedLabel: 'grading service overview',
    paragraphs: [
      'Evansdale lots often need a clean fall away from slabs and garages. We grade and compact so water leaves the structure and the lawn can dry between storms.',
      'When subsurface water remains, we pair grading with drainage on one scope.',
      'Call (319) 464-1889 for a site visit.',
    ],
  },
  'dunkerton/tree-service': {
    title: 'Tree Service in Dunkerton, IA',
    description:
      'Tree pruning and removal for Dunkerton properties, served from Cedar Falls by the A1 crew. Call (319) 464-1889.',
    heading: 'Dunkerton Tree Service from Cedar Falls',
    relatedHref: '/services/tree-service',
    relatedLabel: 'tree service overview',
    paragraphs: [
      'Dunkerton jobs are reviewed and scheduled from our Cedar Falls shop. We prune and remove trees with a written drop plan, cleanup, and stump grinding when scoped.',
      'Storm damage gets prioritized when it is safe to work. Send photos and whether the tree is near lines or structures.',
      'Call (319) 464-1889 to schedule.',
    ],
  },
  'la-porte-city/snow-removal': {
    title: 'Commercial Snow Removal in La Porte City, IA',
    description:
      'Commercial snow removal contracts for La Porte City lots and entries. Priority routing from Cedar Falls. Call (319) 464-1889.',
    heading: 'La Porte City Commercial Snow Removal',
    relatedHref: '/services/snow-removal',
    relatedLabel: 'commercial snow contracts',
    paragraphs: [
      'La Porte City commercial properties need a plow partner that shows up to a trigger depth, not a hope. A1 offers seasonal commercial snow removal for parking lots, entries, and walkways, dispatched from Cedar Falls.',
      'Property managers: send site address, access notes, and opening requirements. We lock pricing before winter.',
      'Call (319) 464-1889 or request a commercial quote.',
    ],
  },
}

export function getCityServicePageCopy(
  citySlug: string,
  serviceSlug: string,
): CityServicePageCopy | undefined {
  return cityServicePageCopy[`${citySlug}/${serviceSlug}`]
}

export function getCityServiceFaqs(citySlug: string): { q: string; a: string }[] {
  const city = getCityBySlug(citySlug)
  if (!city) return []
  return city.faqs
}

export function getCityImage(citySlug: string): string {
  return `/images/${citySlug}-hero.webp`
}
