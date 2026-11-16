import type { MetadataRoute } from 'next'
import { blogPosts } from '@/lib/blog'
import { siteConfig } from '@/lib/metadata'
import { getSitemapUrls } from '@/lib/site-urls'
import { RANKING_LANDING_PATHS } from '@/lib/services'
import { getCityMarket } from '@/lib/location-service-registry'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const allUrls = getSitemapUrls()

  return allUrls.map((url) => {
    const path = url.replace(siteConfig.url, '') || '/'
    const segments = path.split('/').filter(Boolean)
    const isLegacyLanding = (RANKING_LANDING_PATHS as readonly string[]).includes(path)
    const isBlog = path.startsWith('/blog/') && path !== '/blog'
    const isLearn = path.startsWith('/learn/') && path !== '/learn'
    const isProject = path.startsWith('/gallery/') && path !== '/gallery'
    const isService = path.startsWith('/services/') && path !== '/services'
    const isCity =
      segments.length === 1 &&
      !['about', 'services', 'gallery', 'contact', 'blog', 'faqs', 'resources', 'learn', 'privacy', 'terms', 'site-map'].includes(
        segments[0],
      )
    const isProgrammatic =
      segments.length >= 2 &&
      !path.startsWith('/services/') &&
      !path.startsWith('/blog/') &&
      !path.startsWith('/learn/') &&
      !path.startsWith('/gallery/') &&
      !path.startsWith('/api/')

    const citySlugForMarket = isCity ? segments[0] : isProgrammatic ? segments[0] : null
    const market = citySlugForMarket ? getCityMarket(citySlugForMarket) : undefined
    const exploratory = market?.marketTier === 'exploratory'

    let lastModified: Date | undefined
    let changeFrequency: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never' = 'monthly'
    let priority = 0.8

    if (path === '/') {
      priority = 1.0
      changeFrequency = 'weekly'
    } else if (path === '/privacy' || path === '/terms' || path === '/site-map') {
      priority = 0.3
      changeFrequency = 'yearly'
    } else if (isLegacyLanding) {
      priority = 0.95
      changeFrequency = 'monthly'
    } else if (isBlog) {
      const blogPost = blogPosts.find((p) => `/blog/${p.slug}` === path)
      if (blogPost) lastModified = new Date(`${blogPost.date}T12:00:00Z`)
      changeFrequency = 'yearly'
      priority = 0.5
    } else if (isLearn) {
      changeFrequency = 'monthly'
      priority = 0.6
    } else if (isProject) {
      changeFrequency = 'monthly'
      priority = 0.55
    } else if (isService) {
      changeFrequency = 'monthly'
      priority = 0.7
    } else if (isCity) {
      changeFrequency = 'monthly'
      if (exploratory) priority = 0.45
      else priority = path === '/cedar-falls' || path === '/waterloo' ? 0.9 : 0.7
    } else if (isProgrammatic) {
      changeFrequency = 'monthly'
      // Keep URLs (no mass removal); lower priority for exploratory thin pairs.
      priority = exploratory ? 0.35 : 0.6
    }

    return {
      url,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency,
      priority,
    }
  })
}
