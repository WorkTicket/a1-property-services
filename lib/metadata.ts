import { Metadata } from 'next'
import { FOUNDING_YEAR } from '@/lib/years-in-business'

export const siteConfig = {
  name: 'A1 Property Services',
  /** Homepage `<title>` / og:title: brand people type (“A1 landscaping”) plus official name. */
  homeTitle: 'A1 Landscaping Cedar Falls, IA | A1 Property Services',
  url: 'https://a1pslandscape.com',
  description:
    `A1 Landscaping (A1 Property Services) in Cedar Falls & Waterloo, IA. Retaining walls, paver patios & driveways since ${FOUNDING_YEAR}. Free quote: (319) 464-1889.`,
  phone: '+13194641889',
  phoneDisplay: '+1 (319) 464-1889',
  email: 'a1propertyservices0219@gmail.com',
  address: {
    street: '503 Bergstrom Blvd',
    city: 'Cedar Falls',
    state: 'IA',
    zip: '50613',
  },
  social: {
    facebook: 'https://www.facebook.com/A1PropertyServicesCedarValley/',
    googleBusiness: 'https://www.google.com/maps/search/?api=1&query_place_id=ChIJx1yIuk9V5YcRMqQd-z4_YIE',
  },
  googlePlaceId: 'ChIJx1yIuk9V5YcRMqQd-z4_YIE',
  googleReviewUrl: 'https://g.page/r/CTKkHfs-P2CBEBM/review',
  /** Matches Google Business Profile hours. Keep schema and on-page copy in sync. */
  hours: [
    { days: 'Monday–Saturday', opens: '07:00', closes: '19:00', label: '7 AM–7 PM' },
    { days: 'Sunday', opens: '08:30', closes: '16:00', label: '8:30 AM–4 PM' },
  ],
}

export function getGoogleMapsEmbedUrl(): string {
  const { street, city, state, zip } = siteConfig.address
  const place = `${street} ${city}, ${state} ${zip}`.replace(/ /g, '+')
  return `https://www.google.com/maps/embed?origin=mfe&pb=!1m2!2m1!1s${place}`
}

export const localSeoKeywords = [
  'landscaping cedar falls',
  'cedar falls landscaping',
  'cedar falls iowa landscaping',
  'waterloo landscaping',
  'landscaping waterloo ia',
  'black hawk county landscaping',
  'retaining wall cedar falls',
  'paver patio cedar falls',
  'paver driveway cedar falls',
  'lawn care cedar falls',
  'hardscaping cedar falls',
]

export type ServiceSeo = {
  title: string
  description: string
  h1: string
  keywords: string[]
  ogImage?: string
  ogImageAlt?: string
}

export const servicesHubKeywords = [
  'landscaping services cedar falls',
  'landscaping cedar falls ia',
  'landscaping waterloo ia',
  'black hawk county landscaping',
  'hardscaping cedar falls',
  'retaining wall cedar falls',
  'paver patio cedar falls',
  'paver driveway cedar falls',
  'lawn care cedar falls',
]

export const serviceSeoOverrides: Record<string, ServiceSeo> = {
  'retaining-walls': {
    title: 'Retaining Wall Installation | Cedar Falls & Waterloo, IA',
    description:
      'Block & stone retaining walls in Cedar Falls & Waterloo, IA: drainage built for Iowa freeze-thaw. Free quote: (319) 464-1889.',
    h1: 'Retaining Wall Installation in Cedar Falls',
    keywords: [
      'retaining wall installation cedar falls',
      'retaining wall cedar falls',
      'retaining walls cedar falls',
      'retaining walls cedar falls ia',
      'retaining wall waterloo ia',
      'retaining wall contractors waterloo ia',
    ],
    ogImage: '/images/retaining-wall.webp',
    ogImageAlt: 'Retaining wall installation',
  },
  'paver-patio': {
    title: 'Paver Patio Installation | Cedar Falls & Waterloo, IA',
    description:
      'Custom paver patio installation in Cedar Falls & Waterloo, IA. Compacted base built for Iowa freeze-thaw. Free on-site quote. Call (319) 464-1889.',
    h1: 'Paver Patio Installation in Cedar Falls',
    keywords: [
      'paver patio installation cedar falls',
      'paver patio cedar falls',
      'paver patios cedar falls',
      'paver patio cedar falls ia',
    ],
    ogImage: '/images/paver-patio-hero.webp',
    ogImageAlt: 'Paver patio installation',
  },
  'paver-driveway': {
    title: 'Paver Driveway Installation | Cedar Falls & Waterloo IA',
    description:
      'Custom paver driveway installation in Cedar Falls, IA. Deep base built for vehicles and Iowa freeze-thaw. Free on-site quote. Call (319) 464-1889.',
    h1: 'Paver Driveway Installation in Cedar Falls',
    keywords: [
      'paver driveway installation cedar falls',
      'paver driveway cedar falls',
      'paver driveways cedar falls',
      'paver driveway cedar falls ia',
    ],
    ogImage: '/images/driveway-after-2.webp',
    ogImageAlt: 'Paver driveway installation',
  },
  'landscape-installation': {
    title: 'Landscape Installation | Cedar Falls & Waterloo, IA',
    description:
      'Professional landscape plantings in Cedar Falls, IA. Beds, shrubs & trees for Iowa yards. Call (319) 464-1889 for a free estimate.',
    h1: 'Landscape Installation in Cedar Falls',
    keywords: [
      'landscape installation cedar falls',
      'plantings cedar falls ia',
      'landscape plantings cedar falls',
      'landscaping cedar falls ia',
    ],
  },
  'lawn-care': {
    title: 'Lawn Care and Weekly Mowing | Cedar Falls, IA',
    description:
      'Lawn care in Cedar Falls, Iowa: weekly mowing, aeration, fertilization, and weed control. Serving Black Hawk County. Free estimate: (319) 464-1889.',
    h1: 'Lawn Care in Cedar Falls, Iowa',
    keywords: [
      'lawn care cedar falls iowa',
      'lawn care cedar falls',
      'lawn care cedar falls ia',
      'lawn mowing cedar falls',
      'lawn service cedar falls ia',
      'lawn care waterloo iowa',
    ],
  },
  'preservation-restoration': {
    title: 'Landscape Restoration | Cedar Falls & Waterloo, IA',
    description:
      'Landscape restoration services in Cedar Falls, IA. Soil repair, replanting, erosion control, and plant health care. Licensed and insured, with free estimates.',
    h1: 'Landscape Preservation & Restoration in Cedar Falls',
    keywords: [
      'landscape restoration cedar falls',
      'landscape preservation cedar falls',
      'soil repair cedar falls',
      'erosion control cedar falls ia',
    ],
  },
  'tree-service': {
    title: 'Tree Service and Stump Grinding | Cedar Falls, IA',
    description:
      'Professional tree service in Cedar Falls and Waterloo, IA. Pruning, removal, stump grinding, and disease management. Licensed and insured, with free estimates.',
    h1: 'Tree Service in Cedar Falls, IA',
    keywords: [
      'tree service cedar falls',
      'tree removal cedar falls',
      'tree pruning cedar falls',
      'stump grinding cedar falls',
    ],
  },
  'landscape-maintenance': {
    title: 'Landscape Maintenance | Cedar Falls & Waterloo, IA',
    description:
      'Landscape maintenance services in Cedar Falls, IA. Pruning, mulching, edging, and seasonal care. Licensed and insured, with free estimates.',
    h1: 'Landscape Maintenance in Cedar Falls',
    keywords: [
      'landscape maintenance cedar falls',
      'lawn maintenance cedar falls',
      'yard maintenance cedar falls',
      'seasonal cleanup cedar falls',
    ],
  },
  'ponds-water-features': {
    title: 'Ponds & Water Features | Cedar Falls & Waterloo, IA',
    description:
      'Water features installation in Cedar Falls, IA. Custom ponds, waterfalls, koi ponds, and pondless water gardens. Free estimates. Licensed and insured.',
    h1: 'Water Features Installation in Cedar Falls',
    keywords: [
      'water features installation cedar falls',
      'water features cedar falls',
      'water feature installation cedar falls',
      'ponds cedar falls',
    ],
    ogImage: '/images/water-feature-image-1.webp',
    ogImageAlt: 'Water features installation',
  },
  'hydroseeding': {
    title: 'Hydroseeding for New Lawns | Cedar Falls & Waterloo IA',
    description:
      'Hydroseeding in Cedar Falls, IA. Fast lawn establishment for new yards and bare spots. Licensed and insured.',
    h1: 'Hydroseeding in Cedar Falls',
    keywords: [
      'hydroseeding cedar falls',
      'hydroseed cedar falls',
      'lawn establishment cedar falls',
      'erosion control hydroseeding cedar falls',
    ],
  },
  'snow-removal': {
    title: 'Commercial Snow Removal | Cedar Falls & Waterloo, IA',
    description:
      'Commercial snow removal in Cedar Falls & Waterloo, IA: parking lots, entries, walkways & ice treatment on seasonal contracts. Call (319) 464-1889.',
    h1: 'Commercial Snow Removal in Cedar Falls',
    keywords: [
      'commercial snow removal cedar falls',
      'commercial snow plowing cedar falls',
      'commercial snow removal cedar valley',
      'snow removal cedar falls',
      'cedar falls snow removal',
      'snow plowing cedar falls',
      'driveway plowing cedar falls',
      'commercial snow removal waterloo ia',
    ],
  },
  'landscape-design': {
    title: 'Landscape Design Plans | Cedar Falls & Waterloo, IA',
    description:
      'Landscape design in Cedar Falls & Cedar Valley: scaled plans, Iowa plant lists, and phased builds. Free design consult: (319) 464-1889.',
    h1: 'Landscape Design in Cedar Falls',
    keywords: [
      'landscape design cedar falls',
      'landscape design build cedar valley',
      'landscape designer cedar falls ia',
      'yard design cedar falls',
    ],
  },
  'drainage': {
    title: 'Yard Drainage and French Drains | Cedar Falls, IA',
    description:
      'Yard drainage in Cedar Falls, IA: French drains, grading, and surface drainage for Iowa clay. Free estimate: (319) 464-1889.',
    h1: 'Yard Drainage Solutions in Cedar Falls',
    keywords: [
      'yard drainage cedar falls',
      'landscape drainage contractor cedar falls',
      'drainage solutions cedar falls',
      'french drain cedar falls',
      'grading cedar falls',
    ],
  },
  'excavation': {
    title: 'Excavation & Site Prep | Cedar Falls & Waterloo, IA',
    description:
      'Professional excavation in Cedar Falls, IA. Site prep, grading, and excavation for landscaping and construction. Free estimates.',
    h1: 'Excavation in Cedar Falls',
    keywords: [
      'excavation cedar falls',
      'land clearing cedar falls',
      'grading contractor cedar falls',
      'site preparation cedar falls',
    ],
  },
  'sod-installation': {
    title: 'Sod Installation for Lawns | Cedar Falls & Waterloo IA',
    description:
      'Professional sod installation in Cedar Falls, IA. Instant green lawns with proper soil preparation. Free estimates.',
    h1: 'Sod Installation in Cedar Falls',
    keywords: [
      'sod installation cedar falls',
      'sod cedar falls',
      'new lawn cedar falls',
      'sod delivery cedar falls ia',
    ],
  },
  'mulching': {
    title: 'Mulch Installation for Beds | Cedar Falls & Waterloo IA',
    description:
      'Professional mulching in Cedar Falls, IA. Mulch installation for beds, trees, and landscape areas. Free estimates.',
    h1: 'Mulching in Cedar Falls',
    keywords: [
      'mulching cedar falls',
      'mulch delivery cedar falls',
      'mulch installation cedar falls',
      'landscape mulch cedar falls',
    ],
  },
  'rock-landscaping': {
    title: 'Rock Landscaping and River Rock | Cedar Falls, IA',
    description:
      'Rock landscaping in Cedar Falls, IA. River rock, boulders, and stone features for low-maintenance landscapes. Free estimates.',
    h1: 'Rock Landscaping in Cedar Falls',
    keywords: [
      'rock landscaping cedar falls',
      'river rock cedar falls',
      'landscape boulders cedar falls',
      'rock garden cedar falls',
    ],
  },
  'tree-planting': {
    title: 'Tree Planting for Iowa Yards | Cedar Falls & Waterloo',
    description:
      'Professional tree planting in Cedar Falls, IA. Strategic tree planting for shade, privacy, and property value. Free estimates.',
    h1: 'Tree Planting in Cedar Falls',
    keywords: [
      'tree planting cedar falls',
      'tree planting service cedar falls',
      'shade trees cedar falls',
      'ornamental trees cedar falls',
    ],
  },
  'shrub-installation': {
    title: 'Shrub and Foundation Plantings | Cedar Falls, IA',
    description:
      'Professional shrub installation in Cedar Falls, IA. Foundation plantings, hedges, and ornamental shrubs. Free estimates.',
    h1: 'Shrub Installation in Cedar Falls',
    keywords: [
      'shrub installation cedar falls',
      'shrub planting cedar falls',
      'foundation planting cedar falls',
      'hedge installation cedar falls',
    ],
  },
  'commercial-landscaping': {
    title: 'Commercial Landscaping | Cedar Falls & Waterloo, IA',
    description:
      'Commercial landscaping in Cedar Falls & Waterloo, IA: mowing, bed care, and seasonal grounds maintenance. Winter snow is quoted separately. Call (319) 464-1889.',
    h1: 'Commercial Landscaping in Cedar Falls',
    keywords: [
      'commercial landscaping cedar falls',
      'commercial landscape maintenance cedar valley',
      'commercial lawn care cedar falls',
      'business landscaping cedar falls',
      'commercial grounds maintenance waterloo',
    ],
  },
  'residential-landscaping': {
    title: 'Residential Landscaping | Cedar Falls & Waterloo, IA',
    description:
      'Residential landscaping in Cedar Falls, IA. Full-service landscaping for Cedar Falls and Waterloo homes. Free estimates.',
    h1: 'Residential Landscaping in Cedar Falls',
    keywords: [
      'residential landscaping cedar falls',
      'home landscaping cedar falls',
      'residential lawn care cedar falls',
      'yard landscaping cedar falls',
    ],
  },
  'grading': {
    title: 'Yard Grading & Leveling | Cedar Falls & Waterloo, IA',
    description:
      'Yard grading and leveling in Cedar Falls, IA. Fix drainage, level surfaces, and prepare for landscaping. Free estimates.',
    h1: 'Grading & Leveling in Cedar Falls',
    keywords: [
      'yard grading cedar falls',
      'lawn leveling cedar falls',
      'grading contractor cedar falls',
      'land grading cedar falls',
    ],
  },
  'outdoor-living': {
    title: 'Outdoor Living Spaces | Cedar Falls & Waterloo, IA',
    description:
      'Outdoor living spaces in Cedar Falls, IA. Fire pits, outdoor kitchens, patios, and custom entertainment areas. Free estimates.',
    h1: 'Outdoor Living Spaces in Cedar Falls',
    keywords: [
      'outdoor living cedar falls',
      'outdoor kitchen cedar falls',
      'fire pit cedar falls',
      'outdoor entertaining cedar falls',
    ],
  },
}

const defaultOgImage = {
  url: '/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'A1 Property Services landscaping in Cedar Falls and Waterloo, Iowa',
} as const

export const defaultOpenGraph: NonNullable<Metadata['openGraph']> = {
  type: 'website',
  siteName: siteConfig.name,
  locale: 'en_US',
  images: [defaultOgImage],
}

export const defaultTwitter: NonNullable<Metadata['twitter']> = {
  card: 'summary_large_image',
  images: [defaultOgImage.url],
}

const SERP_TITLE_MAX = 60
const META_DESC_MIN = 120
const META_DESC_MAX = 155
const BRAND_SUFFIX = ' | A1 Property Services'
const META_DESC_PAD =
  ' Serving Cedar Falls, Waterloo & Black Hawk County, Iowa. Licensed, insured, free estimates.'

function truncateAtWord(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text
  const truncated = text.slice(0, maxLen - 3)
  const lastSpace = truncated.lastIndexOf(' ')
  const cut = lastSpace > maxLen * 0.5 ? truncated.slice(0, lastSpace) : truncated
  return `${cut.trimEnd()}...`
}

/** Pad short descriptions and trim long ones for SERP/Ahrefs limits. */
export function normalizeMetaDescription(desc: string): string {
  let result = desc.trim()
  if (result.length > META_DESC_MAX) {
    return truncateAtWord(result, META_DESC_MAX)
  }
  if (result.length < META_DESC_MIN) {
    if (!result.endsWith('.')) result += '.'
    result += META_DESC_PAD
    if (result.length > META_DESC_MAX) {
      return truncateAtWord(result, META_DESC_MAX)
    }
  }
  return result
}

/** Build a title that fits within SERP display limits. */
export function buildSeoTitle(title: string, absoluteTitle = false): string {
  if (absoluteTitle) {
    return title.length > SERP_TITLE_MAX ? truncateAtWord(title, SERP_TITLE_MAX) : title
  }
  const withBrand = `${title}${BRAND_SUFFIX}`
  if (withBrand.length <= SERP_TITLE_MAX) return withBrand
  if (title.length <= SERP_TITLE_MAX) return title
  return truncateAtWord(title, SERP_TITLE_MAX)
}

type PageMetadataOptions = {
  title: string
  description?: string
  path?: string
  canonicalPath?: string
  keywords?: string[]
  ogImage?: string
  ogImageAlt?: string
  absoluteTitle?: boolean
  noIndex?: boolean
  openGraphType?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
}

export function generatePageMetadata({
  title,
  description,
  path = '',
  canonicalPath,
  keywords,
  ogImage,
  ogImageAlt,
  absoluteTitle = false,
  noIndex = false,
  openGraphType = 'website',
  publishedTime,
  modifiedTime,
}: PageMetadataOptions): Metadata {
  const fullTitle = buildSeoTitle(title, absoluteTitle)
  const url = `${siteConfig.url}${canonicalPath ?? path}`
  const desc = normalizeMetaDescription(description ?? siteConfig.description)
  const imageUrl = ogImage ?? defaultOgImage.url
  const imageAlt = ogImageAlt ?? defaultOgImage.alt

  return {
    title: { absolute: fullTitle },
    description: desc,
    keywords: keywords ?? localSeoKeywords,
    metadataBase: new URL(siteConfig.url),
    alternates: { canonical: url },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      ...defaultOpenGraph,
      title: fullTitle,
      description: desc,
      url,
      type: openGraphType,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: imageAlt }],
      ...(openGraphType === 'article' && publishedTime
        ? {
            publishedTime,
            modifiedTime: modifiedTime ?? publishedTime,
            authors: [siteConfig.name],
          }
        : {}),
    },
    twitter: {
      ...defaultTwitter,
      title: fullTitle,
      description: desc,
      images: [imageUrl],
    },
  }
}

/**
 * WebSite.publisher / Service.provider must be Organization or Person.
 * Ahrefs schema.org validation rejects LandscapingBusiness as INVALID_ITEMTYPE
 * (it does not walk the subtype tree) and flags @type arrays as invalid.
 * LocalBusiness + additionalType keeps Google and Ahrefs both happy.
 */
export function organizationRef() {
  return {
    '@type': 'Organization' as const,
    '@id': `${siteConfig.url}/#organization`,
    name: siteConfig.name,
  }
}

/** Local pack entity. Separate @id so it is not merged with Organization-only refs. */
export function localBusinessRef() {
  return {
    '@type': 'LocalBusiness' as const,
    '@id': `${siteConfig.url}/#localbusiness`,
    name: siteConfig.name,
  }
}

export function websiteRef() {
  return {
    '@type': 'WebSite' as const,
    '@id': `${siteConfig.url}/#website`,
    name: siteConfig.homeTitle,
    url: siteConfig.url,
  }
}

export function schemaImageObject(url: string) {
  return {
    '@type': 'ImageObject' as const,
    url,
    contentUrl: url,
  }
}

export function breadcrumbJsonLd(items: { name: string; path?: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      // URL string is the schema.org / Google-preferred ListItem.item form.
      ...(item.path
        ? { item: `${siteConfig.url}${item.path === '/' ? '' : item.path}` }
        : {}),
    })),
  }
}

export function faqPageJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }
}

export function articleJsonLd(post: {
  title: string
  excerpt: string
  date: string
  dateModified?: string
  slug: string
  path?: string
  image?: string
}) {
  const path = post.path ?? `/blog/${post.slug}`
  const url = `${siteConfig.url}${path}`
  const imageUrl = post.image
    ? post.image.startsWith('http')
      ? post.image
      : `${siteConfig.url}${post.image}`
    : `${siteConfig.url}/og-image.jpg`
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.dateModified ?? post.date,
    image: schemaImageObject(imageUrl),
    author: { ...organizationRef(), url: siteConfig.url },
    publisher: {
      ...organizationRef(),
      logo: schemaImageObject(`${siteConfig.url}/images/icon.webp`),
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
      url,
    },
  }
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteConfig.url}/#website`,
    // Prefer the full homepage title so Google does not fall back to bare brand name in SERPs.
    name: siteConfig.homeTitle,
    alternateName: [siteConfig.name, 'A1 Landscaping', 'A1 Landscaping Cedar Falls'],
    url: siteConfig.url,
    description: siteConfig.description,
    publisher: organizationRef(),
    inLanguage: 'en-US',
  }
}

export function itemListJsonLd(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'WebPage',
        '@id': item.url,
        name: item.name,
        url: item.url,
      },
    })),
  }
}

export function jsonLdGraph(...schemas: object[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': schemas
      .map((schema) => {
        const rest = { ...(schema as Record<string, unknown>) }
        delete rest['@context']
        return rest
      })
      .filter((schema) => Boolean(schema['@type'])),
  }
}

export function howToJsonLd(
  steps: { title: string; description: string }[],
  options?: { name?: string; description?: string },
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: options?.name ?? 'How to Plan Your Landscaping Project',
    description:
      options?.description ??
      'Steps to plan and execute your landscaping or hardscaping project.',
    step: steps.map((step, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: step.title,
      text: step.description,
    })),
  }
}

/** @deprecated Self-serving AggregateRating/Review on LocalBusiness is ineligible for Google review snippets. Do not emit on this site. */
export function reviewJsonLd(reviews: { author: string; reviewBody: string; ratingValue: string; datePublished: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'AggregateRating',
    itemReviewed: { '@type': 'LocalBusiness', name: siteConfig.name },
    ratingValue: '5.0',
    bestRating: '5',
    reviewCount: reviews.length.toString(),
    review: reviews.map((r) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: r.author },
      reviewBody: r.reviewBody,
      reviewRating: { '@type': 'Rating', ratingValue: r.ratingValue },
      datePublished: r.datePublished,
    })),
  }
}

export function videoObjectJsonLd(video: { name: string; description: string; thumbnailUrl: string; contentUrl: string; uploadDate: string; duration?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: video.name,
    description: video.description,
    thumbnailUrl: video.thumbnailUrl,
    contentUrl: video.contentUrl,
    uploadDate: video.uploadDate,
    ...(video.duration ? { duration: video.duration } : {}),
  }
}

export function imageObjectJsonLd(image: { url: string; caption: string; description?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ImageObject',
    url: image.url,
    contentUrl: image.url,
    caption: image.caption,
    ...(image.description ? { description: image.description } : {}),
  }
}

export function speakableJsonLd(cssSelector: string[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector,
    },
  }
}

/**
 * LocalBusiness JSON-LD for this site.
 * Do not include aggregateRating/review: Google disallows self-serving review
 * markup on a business's own pages (Review snippets → "Invalid object type").
 * Stars come from Google Business Profile, not on-site schema.
 */
export function buildLocalBusinessJsonLd() {
  const googleMapsPlaceUrl = `https://www.google.com/maps/search/?api=1&query_place_id=${siteConfig.googlePlaceId}`

  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    additionalType: 'https://schema.org/LandscapingBusiness',
    '@id': `${siteConfig.url}/#localbusiness`,
    name: siteConfig.name,
    parentOrganization: organizationRef(),
    alternateName: ['A1 Landscaping', 'A1 Property Services Landscaping'],
    image: schemaImageObject(`${siteConfig.url}/og-image.jpg`),
    logo: schemaImageObject(`${siteConfig.url}/images/icon.webp`),
    url: siteConfig.url,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    foundingDate: String(FOUNDING_YEAR),
    sameAs: [siteConfig.social.facebook, googleMapsPlaceUrl],
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.zip,
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 42.5364,
      longitude: -92.4455,
    },
    areaServed: [
      {
        '@type': 'City',
        name: 'Cedar Falls',
        containedInPlace: { '@type': 'State', name: 'Iowa' },
        sameAs: 'https://en.wikipedia.org/wiki/Cedar_Falls,_Iowa',
      },
      {
        '@type': 'City',
        name: 'Waterloo',
        containedInPlace: { '@type': 'State', name: 'Iowa' },
        sameAs: 'https://en.wikipedia.org/wiki/Waterloo,_Iowa',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Black Hawk County',
        containedInPlace: { '@type': 'State', name: 'Iowa' },
        sameAs: 'https://en.wikipedia.org/wiki/Black_Hawk_County,_Iowa',
      },
      { '@type': 'City', name: 'Hudson', containedInPlace: { '@type': 'State', name: 'Iowa' } },
      { '@type': 'City', name: 'Evansdale', containedInPlace: { '@type': 'State', name: 'Iowa' } },
      { '@type': 'City', name: 'Elk Run Heights', containedInPlace: { '@type': 'State', name: 'Iowa' } },
      { '@type': 'City', name: 'Dunkerton', containedInPlace: { '@type': 'State', name: 'Iowa' } },
      { '@type': 'City', name: 'La Porte City', containedInPlace: { '@type': 'State', name: 'Iowa' } },
      { '@type': 'City', name: 'Waverly', containedInPlace: { '@type': 'State', name: 'Iowa' } },
      { '@type': 'City', name: 'Denver', containedInPlace: { '@type': 'State', name: 'Iowa' } },
      { '@type': 'City', name: 'Jesup', containedInPlace: { '@type': 'State', name: 'Iowa' } },
      { '@type': 'City', name: 'Parkersburg', containedInPlace: { '@type': 'State', name: 'Iowa' } },
      { '@type': 'City', name: 'Dike', containedInPlace: { '@type': 'State', name: 'Iowa' } },
    ],
    priceRange: '$$',
    openingHoursSpecification: siteConfig.hours.map((block) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek:
        block.days === 'Sunday'
          ? 'Sunday'
          : ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: block.opens,
      closes: block.closes,
    })),
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: siteConfig.phone,
      contactType: 'customer service',
      email: siteConfig.email,
      areaServed: [
        { '@type': 'City', name: 'Cedar Falls', containedInPlace: { '@type': 'State', name: 'Iowa' } },
        { '@type': 'City', name: 'Waterloo', containedInPlace: { '@type': 'State', name: 'Iowa' } },
        {
          '@type': 'AdministrativeArea',
          name: 'Black Hawk County',
          containedInPlace: { '@type': 'State', name: 'Iowa' },
        },
        { '@type': 'State', name: 'Iowa' },
      ],
      availableLanguage: 'English',
    },
  }
}

/** @deprecated Prefer buildLocalBusinessJsonLd(): same payload, no review markup. */
export const localBusinessJsonLd = buildLocalBusinessJsonLd()

export function webPageJsonLd(options: {
  name: string
  description: string
  path: string
  image?: string
  about?: string
  datePublished?: string
  dateModified?: string
}) {
  const url = `${siteConfig.url}${options.path}`
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: options.name,
    description: options.description,
    ...(options.image
      ? {
          primaryImageOfPage: schemaImageObject(
            options.image.startsWith('http')
              ? options.image
              : `${siteConfig.url}${options.image}`,
          ),
        }
      : {}),
    ...(options.about ? { about: { '@type': 'Thing', name: options.about } } : {}),
    ...(options.datePublished
      ? {
          datePublished: options.datePublished,
          dateModified: options.dateModified ?? options.datePublished,
        }
      : {}),
    isPartOf: websiteRef(),
  }
}

export function blogPostingJsonLd(post: {
  title: string
  excerpt: string
  date: string
  dateModified?: string
  slug: string
  image?: string
  wordCount?: number
}) {
  const url = `${siteConfig.url}/blog/${post.slug}`
  const imageUrl = post.image
    ? post.image.startsWith('http')
      ? post.image
      : `${siteConfig.url}${post.image}`
    : `${siteConfig.url}/og-image.jpg`
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#blogposting`,
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.dateModified ?? post.date,
    author: { ...organizationRef(), url: siteConfig.url },
    publisher: {
      ...organizationRef(),
      logo: schemaImageObject(`${siteConfig.url}/images/icon.webp`),
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url, url },
    image: schemaImageObject(imageUrl),
    ...(typeof post.wordCount === 'number' ? { wordCount: post.wordCount } : {}),
  }
}

export function organizationJsonLd() {
  const googleMapsPlaceUrl = `https://www.google.com/maps/search/?api=1&query_place_id=${siteConfig.googlePlaceId}`
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    logo: schemaImageObject(`${siteConfig.url}/images/icon.webp`),
    description: siteConfig.description,
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.zip,
      addressCountry: 'US',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: siteConfig.phone,
      contactType: 'customer service',
      email: siteConfig.email,
      areaServed: ['Cedar Falls', 'Waterloo', 'Black Hawk County', 'Iowa'],
      availableLanguage: 'English',
    },
    sameAs: [siteConfig.social.facebook, googleMapsPlaceUrl],
  }
}

export function validateJsonLd(schema: object): { valid: boolean; errors: string[] } {
  const errors: string[] = []
  const obj = schema as Record<string, unknown>
  if (!obj['@type']) errors.push('Missing @type')
  return { valid: errors.length === 0, errors }
}
