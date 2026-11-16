import { blogPosts } from '@/lib/blog'
import { learnArticles } from '@/lib/learn'
import { siteConfig } from '@/lib/metadata'
import { allServices, getLegacyLandingPageHref } from '@/lib/services'
import { cities } from '@/lib/cities'
import { projectCaseStudies } from '@/lib/project-case-studies'
import { getCityMarket } from '@/lib/location-service-registry'
import { getCitiesByMarketTier } from '@/lib/internal-linking'

/** Paths that must never appear in sitemap.xml (noindex / utility / consolidated). */
export const SITEMAP_EXCLUDED_PATHS = [
  '/thank-you',
  '/404',
  '/services/retaining-walls',
  '/services/paver-patio',
  '/services/paver-driveway',
  '/services/ponds-water-features',
] as const

/** URLs that should appear in sitemap.xml (excludes non-canonical duplicates). */
export function getSitemapUrls(): string[] {
  return getAllSiteUrls()
}

export function getAllSiteUrls(): string[] {
  const base = siteConfig.url

  const staticPaths = [
    '',
    '/about',
    '/services',
    '/gallery',
    '/contact',
    '/blog',
    '/faqs',
    '/resources',
    '/learn',
    '/privacy',
    '/terms',
    '/site-map',
    '/retaining-wall-in-cedar-falls',
    '/paver-patio-installation',
    '/paver-driveway-cedar-falls',
    '/cedar-falls-water-features',
    '/landscaping-services-in-cedar-falls',
  ]
  const staticUrls = staticPaths.map((path) => `${base}${path}`)
  const serviceUrls = allServices
    .filter((s) => !getLegacyLandingPageHref(s.slug))
    .map((s) => `${base}/services/${s.slug}`)
  const blogUrls = blogPosts.map((p) => `${base}/blog/${p.slug}`)
  const learnUrls = learnArticles.map((a) => `${base}/learn/${a.slug}`)
  const projectUrls = projectCaseStudies.map((study) => `${base}/gallery/${study.slug}`)
  const cityUrls = cities.map((c) => `${base}/${c.slug}`)
  const programmaticUrls: string[] = []
  for (const city of cities) {
    for (const service of allServices) {
      if (getLegacyLandingPageHref(service.slug)) continue
      programmaticUrls.push(`${base}/${city.slug}/${service.slug}`)
    }
  }

  const urls = [
    ...staticUrls,
    ...serviceUrls,
    ...blogUrls,
    ...learnUrls,
    ...projectUrls,
    ...cityUrls,
    ...programmaticUrls,
  ]

  // Defense in depth: never emit excluded / noindex utility paths.
  const excluded = new Set(SITEMAP_EXCLUDED_PATHS.map((p) => `${base}${p}`))
  return urls.filter((url) => !excluded.has(url) && !url.includes('www.'))
}

export type SiteMapGroup = {
  heading: string
  links: { name: string; href: string }[]
}

/** Grouped internal links for the HTML site map (second inbound link for thin pages). */
export function getHtmlSitemapGroups(): SiteMapGroup[] {
  const core: SiteMapGroup = {
    heading: 'Main Pages',
    links: [
      { name: 'Home', href: '/' },
      { name: 'About', href: '/about' },
      { name: 'Services', href: '/services' },
      { name: 'Gallery', href: '/gallery' },
      { name: 'Contact / Free Quote', href: '/contact' },
      { name: 'Blog', href: '/blog' },
      { name: 'Guides', href: '/learn' },
      { name: 'Resources', href: '/resources' },
      { name: 'FAQs', href: '/faqs' },
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms & Conditions', href: '/terms' },
    ],
  }

  const featured: SiteMapGroup = {
    heading: 'Popular Services',
    links: [
      { name: 'Landscaping in Cedar Falls', href: '/landscaping-services-in-cedar-falls' },
      { name: 'Retaining Walls', href: '/retaining-wall-in-cedar-falls' },
      { name: 'Paver Patio Installation', href: '/paver-patio-installation' },
      { name: 'Paver Driveway Cedar Falls', href: '/paver-driveway-cedar-falls' },
      { name: 'Water Features', href: '/cedar-falls-water-features' },
    ],
  }

  const services: SiteMapGroup = {
    heading: 'All Services',
    links: allServices.map((service) => ({
      name: service.name,
      href: getLegacyLandingPageHref(service.slug) ?? `/services/${service.slug}`,
    })),
  }

  const coreCities = getCitiesByMarketTier(['primary', 'secondary'])
  const exploratoryCities = getCitiesByMarketTier(['exploratory'])

  const cityHubsCore: SiteMapGroup = {
    heading: 'Core Service Areas',
    links: coreCities.map((city) => ({
      name: `${city.name}, IA`,
      href: `/${city.slug}`,
    })),
  }

  const cityHubsExploratory: SiteMapGroup = {
    heading: 'Additional Towns (Case-by-Case)',
    links: exploratoryCities.map((city) => ({
      name: `${city.name}, IA`,
      href: `/${city.slug}`,
    })),
  }

  const learn: SiteMapGroup = {
    heading: 'Guides',
    links: learnArticles.map((article) => ({
      name: article.title,
      href: `/learn/${article.slug}`,
    })),
  }

  const projects: SiteMapGroup = {
    heading: 'Project Case Studies',
    links: projectCaseStudies.map((study) => ({
      name: study.h1,
      href: `/gallery/${study.slug}`,
    })),
  }

  const blog: SiteMapGroup = {
    heading: 'Blog',
    links: blogPosts.map((post) => ({
      name: post.title,
      href: `/blog/${post.slug}`,
    })),
  }

  // Prefer listing city×service for core markets first in the HTML map.
  const orderedCities = [...coreCities, ...exploratoryCities]
  const cityServices: SiteMapGroup[] = orderedCities.map((city) => {
    const tier = getCityMarket(city.slug)?.marketTier
    return {
      heading:
        tier === 'exploratory'
          ? `Services in ${city.name} (case-by-case market)`
          : `Services in ${city.name}`,
      links: allServices
        .filter((service) => !getLegacyLandingPageHref(service.slug))
        .map((service) => ({
          name: `${service.name} in ${city.name}`,
          href: `/${city.slug}/${service.slug}`,
        })),
    }
  })

  return [
    core,
    featured,
    services,
    cityHubsCore,
    ...(cityHubsExploratory.links.length ? [cityHubsExploratory] : []),
    learn,
    projects,
    blog,
    ...cityServices,
  ]
}
