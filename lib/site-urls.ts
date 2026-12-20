import { blogPosts } from '@/lib/blog'
import { learnArticles } from '@/lib/learn'
import { siteConfig } from '@/lib/metadata'
import { allServices } from '@/lib/services'
import { projectCaseStudies } from '@/lib/project-case-studies'
import { LIVE_CITY_HUB_SLUGS, SERVICE_AREA_PATH } from '@/lib/seo-consolidation'
import { getCityBySlug } from '@/lib/cities'

/** Paths that must never appear in sitemap.xml (noindex / utility / consolidated). */
export const SITEMAP_EXCLUDED_PATHS = [
  '/thank-you',
  '/404',
  '/retaining-wall-in-cedar-falls',
  '/paver-patio-installation',
  '/paver-driveway-cedar-falls',
  '/cedar-falls-water-features',
  '/landscaping-services-in-cedar-falls',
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
    SERVICE_AREA_PATH,
  ]
  const staticUrls = staticPaths.map((path) => `${base}${path}`)
  const serviceUrls = allServices.map((s) => `${base}/services/${s.slug}`)
  const blogUrls = blogPosts.map((p) => `${base}/blog/${p.slug}`)
  const learnUrls = learnArticles.map((a) => `${base}/learn/${a.slug}`)
  const projectUrls = projectCaseStudies.map((study) => `${base}/gallery/${study.slug}`)
  const cityUrls = LIVE_CITY_HUB_SLUGS.map((slug) => `${base}/${slug}`)

  const urls = [
    ...staticUrls,
    ...serviceUrls,
    ...blogUrls,
    ...learnUrls,
    ...projectUrls,
    ...cityUrls,
  ]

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
      { name: 'Service Area', href: SERVICE_AREA_PATH },
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms & Conditions', href: '/terms' },
    ],
  }

  const featured: SiteMapGroup = {
    heading: 'Popular Services',
    links: [
      { name: 'Landscaping Services', href: '/services' },
      { name: 'Retaining Walls', href: '/services/retaining-walls' },
      { name: 'Paver Patio Installation', href: '/services/paver-patio' },
      { name: 'Paver Driveway', href: '/services/paver-driveway' },
      { name: 'Water Features', href: '/services/ponds-water-features' },
    ],
  }

  const services: SiteMapGroup = {
    heading: 'All Services',
    links: allServices.map((service) => ({
      name: service.name,
      href: `/services/${service.slug}`,
    })),
  }

  const cityHubsCore: SiteMapGroup = {
    heading: 'Core Service Areas',
    links: LIVE_CITY_HUB_SLUGS.map((slug) => {
      const city = getCityBySlug(slug)
      return {
        name: `${city?.name ?? slug}, IA`,
        href: `/${slug}`,
      }
    }),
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

  return [core, featured, services, cityHubsCore, learn, projects, blog]
}
