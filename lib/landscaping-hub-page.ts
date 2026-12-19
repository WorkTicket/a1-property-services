export type LandscapingServiceSection = {
  heading: string
  paragraphs: string[]
  bullets?: string[]
  bulletsHeading?: string
  serviceHref?: string
  serviceLinkLabel?: string
}

export type HubRecentProject = {
  title: string
  description: string
  href: string
  image: string
  imageAlt: string
}

export const landscapingHubPage = {
  path: '/landscaping-services-in-cedar-falls',
  title: 'Hardscape & Landscaping Services Cedar Falls, IA',
  description:
    'Cedar Falls hardscape and landscaping services: retaining walls, paver patios, driveways, lawn care. Local crew. Free quote: (319) 464-1889.',
  keywords: [
    'landscaping services cedar falls',
    'hardscaping cedar falls',
    'hardscape services cedar falls ia',
    'landscape contractor cedar falls',
    'retaining wall cedar falls',
    'paver patio cedar falls',
    'paver driveway cedar falls',
    'water features cedar falls',
    'lawn care cedar falls',
    'landscaping cedar falls ia',
    'black hawk county landscaping',
  ],
  ogImage: '/images/content-landscaping-cedar-falls.webp',
  ogImageAlt: 'Professional landscape installation by A1 Property Services',
  heroImage: '/images/content-landscaping-cedar-falls.webp',
  heroImageAlt: 'Completed landscaping and hardscape work for a local home',
  contentImage: '/images/content-landscaping-cedar-falls.webp',
  contentImageAlt:
    'Professional landscaping installation by A1 Property Services',
  eyebrow: 'Cedar Falls, Iowa',
  h1: 'Hardscape & Landscaping Services in Cedar Falls',
  heroHeading:
    'Spring hardscape schedules fill early — hire A1 for retaining walls, paver patios, and driveways in Cedar Falls, Waterloo, and Black Hawk County.',
  introHeading: 'Hardscape and Full-Service Landscaping Menu',
  introParagraphs: [
    'This page is the hiring menu for Cedar Falls hardscape and landscaping services: retaining walls, custom patios, paver driveways, water features, lawn care, and full installs. We are locally owned in Cedar Falls, Iowa (50613) and work across Waterloo and Black Hawk County.',
    'We plan every project around Iowa clay, freeze-thaw, and how water moves across Black Hawk County lots, from College Hill and North Cedar in Cedar Falls to downtown Waterloo and the Crossroads area. Licensed, insured, and rated 5 stars by local customers — John D. called out a fast, reliable retaining wall job on Google; Ashley K. said they compared estimates and could not have been happier. Browse the city service hub for coverage links, or the homepage for the company overview.',
    'Typical phases: free on-site estimate, written scope and materials, excavation and base, hardscape or planting, finish grade and walkthrough. Bed refreshes can finish in a day or two. Patios and walls often take one to two weeks on site. Full yard packages may phase across several weeks — see our landscaping project timelines guide for weather buffers and seasonal booking.',
  ],
  coreServicesHeading: 'Hardscape & Landscape Services',
  coreServicesIntro:
    'Hardscaping in Cedar Falls usually means a wall, a patio, a driveway, or a combination. From retaining walls built for freeze-thaw to custom paver patios, paver driveways, and water features, our crew focuses on work that lasts: drainage that works, quality materials, and clear written estimates. Request a spring estimate early so walls and patio installs land on the calendar before the busy season.',
  featuredServices: [
    { label: 'Retaining Wall', href: '/retaining-wall-in-cedar-falls' },
    { label: 'Paver Patio', href: '/paver-patio-installation' },
    { label: 'Paver Driveway', href: '/paver-driveway-cedar-falls' },
    { label: 'Water Features', href: '/cedar-falls-water-features' },
  ],
  recentProjects: [
    {
      title: 'Retaining Wall: Hillside',
      description:
        'Block retaining wall with gravel backfill and drain tile on a sloped lot that was washing out after spring thaws.',
      href: '/gallery/hillside-retaining-wall-cedar-falls',
      image: '/images/wall-after-1.webp',
      imageAlt: 'Retaining wall installation on a hillside',
    },
    {
      title: 'Paver Patio: Backyard',
      description:
        'Custom paver patio with steps and outdoor living space: compacted base and edge restraint built for Iowa freeze-thaw.',
      href: '/gallery/raised-paver-patio-cedar-falls',
      image: '/images/patio-after-2.webp',
      imageAlt: 'Paver patio installation in a backyard',
    },
    {
      title: 'Paver Driveway: Replacement',
      description:
        'Failed concrete replaced with a bordered interlocking paver drive on a vehicle-depth base built for Iowa winters.',
      href: '/gallery/paver-driveway-replacement-cedar-falls',
      image: '/images/driveway-after-2.webp',
      imageAlt: 'Paver driveway replacement in Cedar Falls',
    },
    {
      title: 'Full Landscape Install: Cedar Falls & Waterloo',
      description:
        'Complete yard transformation with regrading for clay drainage, planting, and hardscape that ties the whole property together.',
      href: '/gallery',
      image: '/images/landscape-after-1.webp',
      imageAlt: 'Landscape installation project in Cedar Falls, Iowa',
    },
  ] satisfies HubRecentProject[],
  allServicesHeading: 'Full-Service Landscape Work in Cedar Falls & Waterloo',
  allServicesIntro:
    'Installation, maintenance, restoration, and seasonal work for homes and businesses in Cedar Falls, Waterloo, and Black Hawk County: built for Iowa climate and lasting curb appeal.',
  serviceSections: [
    {
      heading: 'Landscape Installation',
      serviceHref: '/services/landscape-installation',
      serviceLinkLabel: 'landscape installation',
      paragraphs: [
        'Full landscape installs for local homes and businesses: grading for drainage, healthy plantings, and hardscape that ties the yard together. We plan around how you use the space and Iowa freeze-thaw so the work holds up.',
      ],
    },
    {
      heading: 'Lawn Care & Mowing',
      serviceHref: '/services/lawn-care',
      serviceLinkLabel: 'lawn care',
      paragraphs: [
        'Reliable mowing, edging, and turf care for residential and commercial properties. We cut at the right height for Iowa grass types and can add aeration, fertilization support, and seasonal cleanups.',
      ],
    },
    {
      heading: 'Landscape Preservation & Restoration',
      serviceHref: '/services/preservation-restoration',
      serviceLinkLabel: 'landscape restoration',
      paragraphs: [
        'Restore tired or neglected yards with pruning, soil improvements, plant replacement, and grading fixes. We start with a site assessment so repairs target what is actually failing.',
      ],
    },
    {
      heading: 'Tree Service',
      serviceHref: '/services/tree-service',
      serviceLinkLabel: 'tree service',
      paragraphs: [
        'Trimming, removal, stump grinding, and storm response for Cedar Falls and Waterloo. Safe work around structures, with planting and transplanting when you need new trees.',
      ],
    },
    {
      heading: 'Landscape Maintenance',
      serviceHref: '/services/landscape-maintenance',
      serviceLinkLabel: 'landscape maintenance',
      paragraphs: [
        'Ongoing bed care, mulching, pruning, and seasonal cleanup so established landscapes stay healthy and neat year-round.',
      ],
    },
    {
      heading: 'Paver Driveways',
      serviceHref: '/paver-driveway-cedar-falls',
      serviceLinkLabel: 'paver driveway',
      paragraphs: [
        'Heavy-duty paver driveways on a vehicle-depth base: herringbone patterns, decorative borders, and replacement of cracked concrete or worn asphalt built for Iowa freeze-thaw.',
      ],
    },
    {
      heading: 'Ponds & Water Features',
      serviceHref: '/cedar-falls-water-features',
      serviceLinkLabel: 'ponds and water features',
      paragraphs: [
        'Custom ponds, pondless waterfalls, and water gardens sized for your yard, with pumps, filtration, and winterization planned for Iowa seasons.',
      ],
    },
    {
      heading: 'Hydroseeding',
      serviceHref: '/services/hydroseeding',
      serviceLinkLabel: 'hydroseeding',
      paragraphs: [
        'Fast, even grass establishment for new lawns, repairs, and slopes. We match seed blends to your site and give clear watering guidance for strong germination.',
      ],
    },
    {
      heading: 'Snow Removal',
      serviceHref: '/services/snow-removal',
      serviceLinkLabel: 'commercial snow removal',
      paragraphs: [
        'Commercial plowing, sidewalk clearing, and ice management with priority response plans for Cedar Falls and Waterloo businesses. Property managers: use the snow service page for the commercial quote checklist.',
      ],
    },
    {
      heading: 'Other Services',
      serviceHref: '/services',
      serviceLinkLabel: 'all landscaping services',
      paragraphs: [
        'Planting, mulching, grading, drainage, and outdoor living add-ons that finish or protect your landscape.',
      ],
      bulletsHeading: 'Additional Landscaping & Hardscaping Services',
      bullets: [
        'Planting & mulching for healthier beds and curb appeal',
        'Grading & drainage to move water away from foundations',
        'Fire pits, edging, and outdoor living accents',
        'Maintenance and restoration for aging landscapes',
      ],
    },
  ] satisfies LandscapingServiceSection[],
  faqs: [
    {
      question: 'Do you do hardscaping in Cedar Falls?',
      answer:
        'Yes. Hardscaping in Cedar Falls is a core part of the work: retaining walls, custom paver patios, paver driveways, and outdoor living built for Iowa freeze-thaw, not as a sideline to mowing.',
    },
    {
      question: 'What landscaping services do you offer in Cedar Falls?',
      answer:
        'A1 Property Services offers full-service landscaping: lawn care and mowing, landscape installation, retaining walls, paver patios, paver driveways, ponds and water features, tree service, drainage, snow removal, and seasonal maintenance for homes and businesses in Cedar Falls, Waterloo, and Black Hawk County.',
    },
    {
      question: 'How much does landscaping cost in Cedar Falls?',
      answer:
        'Cost depends on project size, materials, and scope: small plantings start lower, while walls, patios, and full installs are quoted after a site visit. We give free on-site estimates with clear written pricing and no surprises.',
    },
    {
      question: 'Who is the best landscaper near me in Cedar Falls?',
      answer:
        'Look for a licensed local crew with Iowa freeze-thaw experience, clear written estimates, and strong Google reviews. A1 Property Services is based in Cedar Falls, licensed and insured, and serves Waterloo and Black Hawk County.',
    },
    {
      question: 'Do you serve Cedar Falls, Waterloo, and Black Hawk County?',
      answer:
        'Yes. We are based at 503 Bergstrom Blvd in Cedar Falls, Iowa and serve Waterloo and Black Hawk County, including Hudson, Evansdale, Elk Run Heights, Dunkerton, and La Porte City.',
    },
    {
      question: 'What types of properties do you service?',
      answer:
        'We work on both residential and commercial properties, including homes, office buildings, retail spaces, and large estates in Cedar Falls, Waterloo, and Black Hawk County.',
    },
    {
      question: 'Do you offer ongoing maintenance or only one-time services?',
      answer:
        'We offer both. Schedule routine maintenance like lawn care and seasonal cleanups, or request one-time projects such as landscape installation, hardscaping, or pond creation.',
    },
    {
      question: 'How do I get a quote for my project or maintenance plan?',
      answer:
        'Call (319) 464-1889 or request a quote online. We assess your property and provide a detailed, transparent estimate. We typically respond within 24 hours.',
    },
  ],
  faqHeading: 'Frequently Asked Questions',
  contactHeading: 'Contact Your Local Landscaper',
  contactIntro:
    'Call or fill out the form. We get back quickly with a free estimate.',
  closingCopy:
    'Want a spring hardscape quote? The Cedar Falls and Waterloo crew books retaining walls, paver patios, and driveways early — then lawn care and full landscape installs around the same calendar.',
}
