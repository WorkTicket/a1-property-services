import { allServices, getFaqPageServices, type Service, serviceFaqs, getServicePageHref, getCityServicePageHref, getLegacyLandingPageHref } from '@/lib/services'
import { blogPosts, getSortedPosts, type BlogPost } from '@/lib/blog'
import { cities, type City } from '@/lib/cities'
import { learnArticles } from '@/lib/learn'
import { galleryProjects, type GalleryProject } from '@/lib/images'
import { getCaseStudyHref, projectCaseStudies } from '@/lib/project-case-studies'
import {
  getCityMarket,
  projectsForCity,
  type CityMarketTier,
} from '@/lib/location-service-registry'
import { guideHubLinkSlugs, guidePrimaryServiceSlugs } from '@/lib/upgraded-guide-content'

export const landscapingHubPath = '/landscaping-services-in-cedar-falls'
export const landscapingHubAnchor = 'landscaping services'

export type ContentType = 'service' | 'blog' | 'city' | 'learn' | 'faq' | 'project'

export type LinkedContent = {
  type: ContentType
  slug: string
  title: string
  excerpt: string
  url: string
  relevance: number
}

export type RelatedContentGroup = {
  heading: string
  items: LinkedContent[]
}

/** Curated services that pair well together: shown as "Other Landscaping Services" on service pages. */
const complementaryServiceSlugs: Record<string, string[]> = {
  'landscape-maintenance': ['landscape-installation', 'lawn-care', 'preservation-restoration'],
  'landscape-installation': ['landscape-design', 'mulching', 'rock-landscaping', 'shrub-installation'],
  'lawn-care': ['landscape-maintenance', 'hydroseeding', 'sod-installation'],
  'preservation-restoration': ['landscape-installation', 'landscape-maintenance', 'tree-service'],
  'tree-service': ['tree-planting', 'shrub-installation', 'landscape-maintenance'],
  'ponds-water-features': ['outdoor-living', 'paver-patio', 'landscape-design'],
  'hydroseeding': ['sod-installation', 'lawn-care', 'grading'],
  'snow-removal': ['landscape-maintenance', 'commercial-landscaping', 'lawn-care'],
  'landscape-design': ['landscape-installation', 'outdoor-living', 'residential-landscaping'],
  'drainage': ['excavation', 'grading', 'rock-landscaping', 'retaining-walls'],
  'excavation': ['grading', 'drainage', 'sod-installation'],
  'sod-installation': ['lawn-care', 'hydroseeding', 'landscape-installation'],
  'mulching': ['landscape-maintenance', 'shrub-installation', 'landscape-installation'],
  'rock-landscaping': ['landscape-installation', 'drainage', 'retaining-walls'],
  'tree-planting': ['tree-service', 'shrub-installation', 'landscape-installation'],
  'shrub-installation': ['landscape-installation', 'mulching', 'landscape-maintenance'],
  'commercial-landscaping': ['landscape-maintenance', 'snow-removal', 'lawn-care'],
  'residential-landscaping': ['landscape-design', 'landscape-installation', 'landscape-maintenance'],
  'grading': ['excavation', 'drainage', 'sod-installation'],
  'outdoor-living': ['paver-patio', 'paver-driveway', 'ponds-water-features', 'landscape-design'],
  'retaining-walls': ['drainage', 'excavation', 'rock-landscaping', 'paver-patio', 'paver-driveway'],
  'paver-patio': ['paver-driveway', 'outdoor-living', 'retaining-walls', 'landscape-design'],
  'paver-driveway': ['paver-patio', 'retaining-walls', 'grading', 'landscape-design'],
}

function serviceUrl(slug: string) { return getServicePageHref(slug) }
function blogUrl(slug: string) { return `/blog/${slug}` }
function cityUrl(slug: string) { return `/${slug}` }
function cityServiceUrl(city: string, service: string) { return getCityServicePageHref(city, service) }
function learnUrl(slug: string) { return `/learn/${slug}` }
function faqUrl() { return `/faqs` }
function projectUrl() { return `/gallery` }

const galleryCategoryByService: Partial<Record<string, Exclude<GalleryProject['category'], never>>> = {
  'retaining-walls': 'hardscape',
  'paver-patio': 'paver-patios',
  'paver-driveway': 'paver-driveways',
  'ponds-water-features': 'water',
  'outdoor-living': 'paver-patios',
  'lawn-care': 'lawn-mowing',
  'landscape-installation': 'landscape-installation',
  'landscape-design': 'landscape-installation',
  'residential-landscaping': 'landscape-installation',
  'rock-landscaping': 'hardscape',
  'drainage': 'hardscape',
  'grading': 'hardscape',
  'excavation': 'hardscape',
  'mulching': 'landscape-installation',
  'shrub-installation': 'landscape-installation',
  'tree-planting': 'landscape-installation',
  'tree-service': 'landscape-installation',
}

const TIER_RANK: Record<CityMarketTier, number> = {
  primary: 0,
  secondary: 1,
  exploratory: 2,
}

/** Cities ordered for navigation / related links: core markets first. */
export function getCitiesByMarketTier(tiers?: CityMarketTier[]): City[] {
  const allowed = tiers ? new Set(tiers) : null
  return [...cities]
    .filter((city) => {
      const market = getCityMarket(city.slug)
      if (!market) return false
      if (allowed && !allowed.has(market.marketTier)) return false
      return true
    })
    .sort((a, b) => {
      const tierA = getCityMarket(a.slug)?.marketTier ?? 'exploratory'
      const tierB = getCityMarket(b.slug)?.marketTier ?? 'exploratory'
      const rank = TIER_RANK[tierA] - TIER_RANK[tierB]
      if (rank !== 0) return rank
      return a.name.localeCompare(b.name)
    })
}

export type ServiceAreaNavGroup = {
  heading: string
  note?: string
  cities: City[]
}

/** Footer / services-hub location navigation — organized, honest availability. */
export function getServiceAreaNavGroups(): ServiceAreaNavGroup[] {
  const core = getCitiesByMarketTier(['primary', 'secondary'])
  const exploratory = getCitiesByMarketTier(['exploratory'])
  return [
    {
      heading: 'Core service area',
      note: 'Cedar Falls / Waterloo focus plus nearby Black Hawk County towns we regularly serve.',
      cities: core,
    },
    {
      heading: 'Additional towns we review',
      note: 'Jobs outside our primary focus are reviewed case by case from Cedar Falls.',
      cities: exploratory,
    },
  ].filter((group) => group.cities.length > 0)
}

/** Prefer nearby cities in the same/higher-confidence market tiers. */
export function getNearbyCitiesForPage(citySlug: string, limit = 4): City[] {
  const currentTier = getCityMarket(citySlug)?.marketTier
  const others = cities.filter((c) => c.slug !== citySlug)
  if (others.length === 0) return []

  // Build preference buckets in order (do not re-sort exploratory behind primary).
  const buckets: CityMarketTier[] =
    currentTier === 'exploratory'
      ? ['exploratory', 'secondary', 'primary']
      : ['primary', 'secondary']

  const preferred: City[] = []
  for (const tier of buckets) {
    preferred.push(...getCitiesByMarketTier([tier]).filter((c) => c.slug !== citySlug))
  }
  const preferredSet = new Set(preferred.map((c) => c.slug))
  const remainder = others.filter((c) => !preferredSet.has(c.slug))

  // Rotate within the first bucket so inbound links still distribute.
  const firstBucket = getCitiesByMarketTier([buckets[0]]).filter((c) => c.slug !== citySlug)
  const start = Math.max(0, cities.findIndex((c) => c.slug === citySlug))
  const rotatedFirst =
    firstBucket.length === 0
      ? []
      : [
          ...firstBucket.slice(start % firstBucket.length),
          ...firstBucket.slice(0, start % firstBucket.length),
        ]
  const restPreferred = preferred.filter((c) => !rotatedFirst.some((r) => r.slug === c.slug))

  return [...rotatedFirst, ...restPreferred, ...remainder].slice(0, limit)
}

/** Complementary services that resolve to a real local city×service URL (not CF ranking dupes). */
export function getComplementaryServicesForCity(
  citySlug: string,
  serviceSlug: string,
  limit = 4,
): Service[] {
  const candidates = getComplementaryServices(serviceSlug, limit + 4)
  const local: Service[] = []
  for (const service of candidates) {
    if (getLegacyLandingPageHref(service.slug) && citySlug !== 'cedar-falls') {
      // Ranking-consolidated hardscape: do not imply a local city×service page exists.
      continue
    }
    local.push(service)
    if (local.length >= limit) break
  }
  if (local.length >= limit) return local

  for (const service of allServices) {
    if (service.slug === serviceSlug) continue
    if (local.some((s) => s.slug === service.slug)) continue
    if (getLegacyLandingPageHref(service.slug) && citySlug !== 'cedar-falls') continue
    local.push(service)
    if (local.length >= limit) break
  }
  return local
}

function toLinked(item: LinkedContent): LinkedContent {
  return item
}

function keywordMatch(text: string, terms: string[]): number {
  const lower = text.toLowerCase()
  let score = 0
  for (const term of terms) {
    if (lower.includes(term.toLowerCase())) score++
  }
  return score
}

function tokenize(text: string): string[] {
  return text.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)
}

function textOverlap(a: string, b: string): number {
  const tokensA = new Set(tokenize(a))
  const tokensB = tokenize(b)
  return tokensB.filter(t => tokensA.has(t)).length
}

export function getComplementaryServices(serviceSlug: string, limit = 3): Service[] {
  const curated = complementaryServiceSlugs[serviceSlug]
  if (curated) {
    return curated
      .filter(slug => slug !== serviceSlug)
      .slice(0, limit)
      .map(slug => allServices.find(s => s.slug === slug))
      .filter((s): s is Service => !!s)
  }

  const service = allServices.find(s => s.slug === serviceSlug)
  if (!service) return []

  const sameCategory = allServices.filter(
    s => s.slug !== serviceSlug && s.category === service.category
  )

  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit)
  }

  const others = allServices.filter(
    s => s.slug !== serviceSlug && s.category !== service.category
  )
  return [...sameCategory, ...others].slice(0, limit)
}

export function getRelatedServices(serviceSlug: string, limit = 4): LinkedContent[] {
  return getComplementaryServices(serviceSlug, limit).map(s => toLinked({
    type: 'service',
    slug: s.slug,
    title: s.name,
    excerpt: s.shortDesc,
    url: serviceUrl(s.slug),
    relevance: 10,
  }))
}

export function getBlogsForService(serviceSlug: string, limit = 3): LinkedContent[] {
  const service = allServices.find(s => s.slug === serviceSlug)
  const keywords = [
    serviceSlug.replace(/-/g, ' '),
    service?.name?.toLowerCase() ?? '',
  ]

  const scored = blogPosts.map(post => {
    const postText = (post.title + ' ' + post.excerpt + ' ' + post.content.join(' ')).toLowerCase()
    let score = keywords.some(kw => kw && postText.includes(kw)) ? 1 : 0
    if (service) {
      score += keywordMatch(postText, [service.name, serviceSlug.replace(/-/g, ' ')])
    }
    return { post, score }
  })

  return scored
    .filter(s => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(s => toLinked({
      type: 'blog',
      slug: s.post.slug,
      title: s.post.title,
      excerpt: s.post.excerpt,
      url: blogUrl(s.post.slug),
      relevance: s.score,
    }))
}

export function getCitiesForService(serviceSlug: string, limit = 8): LinkedContent[] {
  const service = allServices.find(s => s.slug === serviceSlug)
  const serviceLabel = service?.name ?? serviceSlug.replace(/-/g, ' ')
  const ranking = getLegacyLandingPageHref(serviceSlug)

  // Core markets first; exploratory capped so related blocks don't imply equal coverage.
  const ordered = [
    ...getCitiesByMarketTier(['primary', 'secondary']),
    ...getCitiesByMarketTier(['exploratory']),
  ]

  return ordered.slice(0, limit).map((c) => {
    const tier = getCityMarket(c.slug)?.marketTier
    const exploratory = tier === 'exploratory'
    return toLinked({
      type: 'city',
      slug: c.slug,
      title: ranking ? `${c.name}, IA` : `${serviceLabel} in ${c.name}`,
      excerpt: ranking
        ? `${serviceLabel} details use our Cedar Falls hardscape landing; we still serve ${c.name}.`
        : exploratory
          ? `${serviceLabel} requests in ${c.name} reviewed case by case from Cedar Falls.`
          : `${serviceLabel} for homes and businesses in ${c.name}, Iowa`,
      url: ranking ? cityUrl(c.slug) : cityServiceUrl(c.slug, serviceSlug),
      relevance: exploratory ? 3 : tier === 'primary' ? 8 : 5,
    })
  })
}

export function getProjectsForService(serviceSlug: string, limit = 8): LinkedContent[] {
  const category = galleryCategoryByService[serviceSlug]
  if (!category) return []

  return galleryProjects
    .filter((p) => p.category === category)
    .slice(0, limit)
    .map((p) =>
      toLinked({
        type: 'project',
        slug: p.id,
        title: p.title,
        excerpt: p.description,
        url: getCaseStudyHref(p.id) ?? projectUrl(),
        relevance: 8,
      }),
    )
}

export function getLearnForService(serviceSlug: string, limit = 3): LinkedContent[] {
  return learnArticles
    .filter(a => a.relatedServices.includes(serviceSlug))
    .slice(0, limit)
    .map(a => toLinked({
      type: 'learn',
      slug: a.slug,
      title: a.title,
      excerpt: a.excerpt,
      url: learnUrl(a.slug),
      relevance: 10,
    }))
}

export function getServiceRelatedContentGroups(serviceSlug: string): RelatedContentGroup[] {
  const groups: RelatedContentGroup[] = []

  const blogs = getBlogsForService(serviceSlug)
  if (blogs.length > 0) groups.push({ heading: 'Related Articles', items: blogs })

  const learn = getLearnForService(serviceSlug)
  if (learn.length > 0) groups.push({ heading: 'Guides', items: learn })

  const projects = getProjectsForService(serviceSlug)
  if (projects.length > 0) groups.push({ heading: 'Project Examples', items: projects })

  const cityPages = getCitiesForService(serviceSlug)
  if (cityPages.length > 0) {
    groups.push({ heading: 'Service Areas', items: cityPages })
  }

  return groups
}

export function getFaqsForService(serviceSlug: string, limit = 3): LinkedContent[] {
  const faqs = serviceFaqs[serviceSlug] ?? []
  return faqs.slice(0, limit).map(f => toLinked({
    type: 'faq',
    slug: serviceSlug,
    title: f.question,
    excerpt: f.answer.slice(0, 120),
    url: `${faqUrl()}#${serviceSlug}`,
    relevance: 7,
  }))
}

export function getServicesForBlog(blogSlug: string, limit = 3): LinkedContent[] {
  const post = blogPosts.find(p => p.slug === blogSlug)
  if (!post) return []

  const primarySlugs = guidePrimaryServiceSlugs[blogSlug] ?? []
  const primaryLinks = primarySlugs
    .map((slug) => allServices.find((service) => service.slug === slug))
    .filter((service): service is Service => Boolean(service))
    .map((service) =>
      toLinked({
        type: 'service',
        slug: service.slug,
        title: service.name,
        excerpt: service.shortDesc,
        url: serviceUrl(service.slug),
        relevance: 10,
      }),
    )

  const hubLinks: LinkedContent[] = guideHubLinkSlugs.has(blogSlug)
    ? [
        toLinked({
          type: 'service',
          slug: 'landscaping-services-hub',
          title: 'Landscaping services',
          excerpt: 'Full hiring menu for Cedar Falls hardscape and landscaping.',
          url: landscapingHubPath,
          relevance: 9,
        }),
      ]
    : []

  const postText = (post.title + ' ' + post.excerpt + ' ' + post.content.join(' ')).toLowerCase()
  const already = new Set([...primaryLinks, ...hubLinks].map((item) => item.slug))

  const scored = allServices.map(service => {
    const serviceTerms = (service.name + ' ' + service.shortDesc + ' ' + service.longDesc).toLowerCase()
    const overlap = textOverlap(postText, serviceTerms)
    const directMatch = postText.includes(service.name.toLowerCase()) ? 3 : 0
    return { service, score: overlap + directMatch }
  })

  const scoredLinks = scored
    .filter((s) => s.score > 0 && !already.has(s.service.slug))
    .sort((a, b) => b.score - a.score)
    .map((s) =>
      toLinked({
        type: 'service',
        slug: s.service.slug,
        title: s.service.name,
        excerpt: s.service.shortDesc,
        url: serviceUrl(s.service.slug),
        relevance: s.score,
      }),
    )

  return [...primaryLinks, ...hubLinks, ...scoredLinks].slice(0, limit)
}

export function getBlogsForBlog(blogSlug: string, limit = 3): LinkedContent[] {
  const post = blogPosts.find(p => p.slug === blogSlug)
  if (!post) return []

  const sameCategory = blogPosts.filter(
    p => p.slug !== blogSlug && p.category === post.category
  )

  const scored = sameCategory.map(p => {
    const overlap = textOverlap(post.content.join(' '), p.content.join(' '))
    return { post: p, score: overlap }
  })

  const sorted = scored.sort((a, b) => b.score - a.score).slice(0, limit)

  if (sorted.length < limit) {
    const extras = blogPosts.filter(
      p => p.slug !== blogSlug && p.category !== post.category
    )
    for (const extra of extras) {
      if (sorted.length >= limit) break
      sorted.push({ post: extra, score: 1 })
    }
  }

  return sorted.slice(0, limit).map(s => toLinked({
    type: 'blog',
    slug: s.post.slug,
    title: s.post.title,
    excerpt: s.post.excerpt,
    url: blogUrl(s.post.slug),
    relevance: s.score,
  }))
}

export function getFaqsForBlog(blogSlug: string, limit = 2): LinkedContent[] {
  const post = blogPosts.find(p => p.slug === blogSlug)
  if (!post) return []

  const postText = (post.title + ' ' + post.excerpt).toLowerCase()

  const scored: { faq: { question: string; answer: string }; slug: string; score: number }[] = []

  for (const [slug, faqs] of Object.entries(serviceFaqs)) {
    for (const faq of faqs) {
      const faqText = (faq.question + ' ' + faq.answer).toLowerCase()
      const score = keywordMatch(faqText, tokenize(postText).slice(0, 10))
      if (score > 0) {
        scored.push({ faq, slug, score })
      }
    }
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(s => toLinked({
      type: 'faq',
      slug: s.slug,
      title: s.faq.question,
      excerpt: s.faq.answer.slice(0, 120),
      url: `${faqUrl()}#${s.slug}`,
      relevance: s.score,
    }))
}

export function getBlogsForLearn(learnSlug: string, limit = 3): LinkedContent[] {
  const article = learnArticles.find(a => a.slug === learnSlug)
  if (!article) return []

  const articleText = article.sections.map(s => s.heading + ' ' + s.paragraphs.join(' ')).join(' ').toLowerCase()

  const scored = blogPosts.map(post => {
    const postText = (post.title + ' ' + post.excerpt).toLowerCase()
    const overlap = textOverlap(articleText, postText)
    const related = article.relatedServices.some(rs => postText.includes(rs.replace(/-/g, ' '))) ? 2 : 0
    return { post, score: overlap + related }
  })

  return scored
    .filter(s => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(s => toLinked({
      type: 'blog',
      slug: s.post.slug,
      title: s.post.title,
      excerpt: s.post.excerpt,
      url: blogUrl(s.post.slug),
      relevance: s.score,
    }))
}

export function getServicesForLearn(learnSlug: string, limit = 4): LinkedContent[] {
  const article = learnArticles.find(a => a.slug === learnSlug)
  if (!article) return []

  const related = allServices.filter(s => article.relatedServices.includes(s.slug))
  if (related.length >= limit) return related.slice(0, limit).map(s => toLinked({
    type: 'service', slug: s.slug, title: s.name, excerpt: s.shortDesc, url: serviceUrl(s.slug), relevance: 10,
  }))

  return related.map(s => toLinked({
    type: 'service', slug: s.slug, title: s.name, excerpt: s.shortDesc, url: serviceUrl(s.slug), relevance: 10,
  }))
}

export function getCitiesForLearn(learnSlug: string): LinkedContent[] {
  const article = learnArticles.find(a => a.slug === learnSlug)
  if (!article) return []

  return article.relatedCities.map(c => {
    const city = cities.find(ct => ct.slug === c)
    return toLinked({
      type: 'city', slug: c, title: city?.name ?? c, excerpt: `Landscaping services in ${city?.name ?? c}`,
      url: cityUrl(c), relevance: 8,
    })
  })
}

export function getLearnForCity(citySlug: string, limit = 3): LinkedContent[] {
  return learnArticles
    .filter((article) => article.relatedCities.includes(citySlug))
    .slice(0, limit)
    .map((article) =>
      toLinked({
        type: 'learn',
        slug: article.slug,
        title: article.title,
        excerpt: article.excerpt,
        url: learnUrl(article.slug),
        relevance: 7,
      }),
    )
}

export function getServicesForCity(citySlug: string): LinkedContent[] {
  const city = cities.find((c) => c.slug === citySlug)
  const cityName = city?.name ?? citySlug.replace(/-/g, ' ')

  return allServices.map((s) => {
    const ranking = getLegacyLandingPageHref(s.slug)
    if (ranking && citySlug !== 'cedar-falls') {
      // Honest destination: city hub (hardscape landing noted elsewhere), not “{service} in {city}” → CF URL.
      return toLinked({
        type: 'service',
        slug: s.slug,
        title: s.name,
        excerpt: `${s.name} for ${cityName} — detailed hardscape landing is our Cedar Falls page.`,
        url: cityUrl(citySlug),
        relevance: 4,
      })
    }
    return toLinked({
      type: 'service',
      slug: s.slug,
      title: s.name,
      excerpt: `${s.name} in ${cityName}`,
      url: cityServiceUrl(citySlug, s.slug),
      relevance: 6,
    })
  })
}

/** Verified project case studies for a city hub (inbound to /gallery/{slug}). */
export function getProjectsForCityPage(citySlug: string, limit = 4): LinkedContent[] {
  return projectsForCity(citySlug)
    .slice(0, limit)
    .map((study) =>
      toLinked({
        type: 'project',
        slug: study.slug,
        title: study.title,
        excerpt: study.h1,
        url: `/gallery/${study.slug}`,
        relevance: 9,
      }),
    )
}

export function getBlogsForCity(citySlug: string, limit = 3): LinkedContent[] {
  const city = cities.find(c => c.slug === citySlug)
  if (!city) return []

  const cityName = city.name.toLowerCase()
  const scored = blogPosts.map(post => {
    const postText = (post.title + ' ' + post.excerpt + ' ' + post.content.join(' ')).toLowerCase()
    const score = keywordMatch(postText, [cityName, city.county.toLowerCase()])
    return { post, score }
  })

  return scored
    .filter(s => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(s => toLinked({
      type: 'blog', slug: s.post.slug, title: s.post.title, excerpt: s.post.excerpt,
      url: blogUrl(s.post.slug), relevance: s.score,
    }))
}

export function getServiceLinksForFaq(limit = 6): LinkedContent[] {
  return getFaqPageServices()
    .slice(0, limit)
    .map(s => toLinked({
      type: 'service', slug: s.slug, title: s.name, excerpt: s.shortDesc,
      url: serviceUrl(s.slug), relevance: 7,
    }))
}

export function getRelatedContent(serviceSlug: string): {
  services: Service[]
  blogPosts: BlogPost[]
  cities: { slug: string; name: string }[]
  galleryCount: number
  faqCount: number
} {
  const service = allServices.find(s => s.slug === serviceSlug)

  const relatedServices = getComplementaryServices(serviceSlug, 3)

  const relatedBlogPosts = blogPosts.filter(post => {
    const slug = serviceSlug
    const keywords = [slug.replace(/-/g, ' '), service?.name.toLowerCase() ?? '']
    const postText = (post.title + ' ' + post.excerpt + ' ' + post.content.join(' ')).toLowerCase()
    return keywords.some(kw => kw && postText.includes(kw))
  }).slice(0, 3)

  const relatedCities = getCitiesByMarketTier(['primary', 'secondary']).map((c) => ({
    slug: c.slug,
    name: c.name,
  }))

  const galleryCount = galleryProjects.filter((p) => {
    const category = galleryCategoryByService[serviceSlug]
    return category ? p.category === category : false
  }).length

  const faqCount = serviceFaqs[serviceSlug]?.length ?? 0

  return { services: relatedServices, blogPosts: relatedBlogPosts, cities: relatedCities, galleryCount, faqCount }
}

export function getRelatedContentForBlog(blogSlug: string): {
  services: Service[]
  blogPosts: BlogPost[]
} {
  const post = blogPosts.find(p => p.slug === blogSlug)
  if (!post) return { services: [], blogPosts: [] }

  const categoryRelatedPosts = blogPosts.filter(
    p => p.slug !== blogSlug && p.category === post.category
  ).slice(0, 3)

  const postText = (post.title + ' ' + post.excerpt).toLowerCase()

  const relatedServices = allServices.filter(service => {
    const serviceTerms = (service.name + ' ' + service.shortDesc).toLowerCase()
    return postText.includes(serviceTerms.slice(0, 20))
  })

  return {
    services: relatedServices.slice(0, 3),
    blogPosts: categoryRelatedPosts,
  }
}

export function getAllRelatedGroups(contentType: ContentType, slug: string): RelatedContentGroup[] {
  const groups: RelatedContentGroup[] = []

  switch (contentType) {
    case 'service': {
      groups.push(...getServiceRelatedContentGroups(slug))
      break
    }

    case 'blog': {
      const services = getServicesForBlog(slug)
      if (services.length > 0) groups.push({ heading: 'Related Services', items: services })

      const blogs = getBlogsForBlog(slug)
      if (blogs.length > 0) groups.push({ heading: 'Related Articles', items: blogs })

      const faqs = getFaqsForBlog(slug)
      if (faqs.length > 0) groups.push({ heading: 'Related FAQs', items: faqs })
      break
    }

    case 'city': {
      const services = getServicesForCity(slug).slice(0, 6)
      if (services.length > 0) groups.push({ heading: 'Our Services', items: services })

      const learn = getLearnForCity(slug)
      if (learn.length > 0) groups.push({ heading: 'Local Guides', items: learn })

      const blogs = getBlogsForCity(slug)
      if (blogs.length > 0) groups.push({ heading: 'Articles for Your Area', items: blogs })
      break
    }

    case 'learn': {
      const services = getServicesForLearn(slug)
      if (services.length > 0) groups.push({ heading: 'Related Services', items: services })

      const blogs = getBlogsForLearn(slug)
      if (blogs.length > 0) groups.push({ heading: 'Related Articles', items: blogs })

      const cities = getCitiesForLearn(slug)
      if (cities.length > 0) groups.push({ heading: 'Service Areas', items: cities })
      break
    }

    case 'faq': {
      const services = getServiceLinksForFaq()
      if (services.length > 0) groups.push({ heading: 'Our Services', items: services })
      break
    }

    case 'project': {
      const caseStudies = projectCaseStudies.slice(0, 6).map((study) =>
        toLinked({
          type: 'project',
          slug: study.slug,
          title: study.h1,
          excerpt: study.description,
          url: `/gallery/${study.slug}`,
          relevance: 8,
        }),
      )
      if (caseStudies.length > 0) groups.push({ heading: 'Project Overview', items: caseStudies })

      const galleryServices = ['retaining-walls', 'paver-patio', 'paver-driveway', 'ponds-water-features', 'lawn-care', 'landscape-installation']
      const services = allServices
        .filter(s => galleryServices.includes(s.slug))
        .map(s => toLinked({
          type: 'service', slug: s.slug, title: s.name, excerpt: s.shortDesc,
          url: serviceUrl(s.slug), relevance: 5,
        }))
      if (services.length > 0) groups.push({ heading: 'Services', items: services })

      const blogs = getSortedPosts().slice(0, 3).map(p => toLinked({
        type: 'blog', slug: p.slug, title: p.title, excerpt: p.excerpt,
        url: blogUrl(p.slug), relevance: 4,
      }))
      if (blogs.length > 0) groups.push({ heading: 'Related Articles', items: blogs })
      break
    }
  }

  return groups
}

export type ContentSegment =
  | { type: 'text'; content: string }
  | { type: 'link'; content: string; url: string; title: string }

export function getContentSegments(
  content: string,
  maxLinks = 3,
  excludeSlugs: string[] = [],
): ContentSegment[] {
  const candidates = getContextualLinks(content, maxLinks, excludeSlugs)
  if (candidates.length === 0) return [{ type: 'text', content }]

  const contentLower = content.toLowerCase()
  const matches: { index: number; text: string; candidate: LinkedContent }[] = []

  for (const candidate of candidates) {
    const needle = candidate.title.toLowerCase()
    const idx = contentLower.indexOf(needle)
    if (idx !== -1) {
      matches.push({ index: idx, text: content.slice(idx, idx + candidate.title.length), candidate })
    }
  }

  matches.sort((a, b) => a.index - b.index)

  const result: ContentSegment[] = []
  let lastIndex = 0

  for (const match of matches) {
    if (match.index < lastIndex) continue
    if (match.index > lastIndex) {
      result.push({ type: 'text', content: content.slice(lastIndex, match.index) })
    }
    result.push({ type: 'link', content: match.text, url: match.candidate.url, title: match.candidate.title })
    lastIndex = match.index + match.text.length
  }

  if (lastIndex < content.length) {
    result.push({ type: 'text', content: content.slice(lastIndex) })
  }

  return result
}

export function getContextualLinks(
  content: string,
  maxLinks = 3,
  excludeSlugs: string[] = [],
): LinkedContent[] {
  const contentLower = content.toLowerCase()
  const candidates: LinkedContent[] = []
  const excluded = new Set(excludeSlugs)

  if (
    !excluded.has('landscaping-services-hub') &&
    (contentLower.includes(landscapingHubAnchor) || contentLower.includes('landscaping services hub'))
  ) {
    candidates.push(
      toLinked({
        type: 'service',
        slug: 'landscaping-services-hub',
        title: landscapingHubAnchor,
        excerpt: 'Full hiring menu for Cedar Falls hardscape and landscaping.',
        url: landscapingHubPath,
        relevance: 7,
      }),
    )
  }

  for (const service of allServices) {
    if (excluded.has(service.slug)) continue
    const nameLower = service.name.toLowerCase()
    if (contentLower.includes(nameLower) && !candidates.some(c => c.slug === service.slug)) {
      candidates.push(toLinked({
        type: 'service', slug: service.slug, title: service.name, excerpt: service.shortDesc,
        url: serviceUrl(service.slug), relevance: 6,
      }))
    }
  }

  for (const post of blogPosts) {
    const titleLower = post.title.toLowerCase()
    if (contentLower.includes(titleLower.slice(0, 30)) && !candidates.some(c => c.slug === post.slug)) {
      candidates.push(toLinked({
        type: 'blog', slug: post.slug, title: post.title, excerpt: post.excerpt,
        url: blogUrl(post.slug), relevance: 4,
      }))
    }
  }

  return candidates.slice(0, maxLinks)
}
