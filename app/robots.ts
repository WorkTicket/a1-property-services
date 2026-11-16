import type { MetadataRoute } from 'next'
import { siteConfig } from '@/lib/metadata'
import { AI_CRAWLERS, ROBOTS_DISALLOW, robotsSitemapUrl } from '@/lib/robots-policy.mjs'

export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [...ROBOTS_DISALLOW],
      },
      ...AI_CRAWLERS.map((userAgent: string) => ({
        userAgent,
        allow: '/',
        disallow: [...ROBOTS_DISALLOW],
      })),
    ],
    sitemap: robotsSitemapUrl(siteConfig.url),
  }
}
