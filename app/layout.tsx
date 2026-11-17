import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import '../styles/globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import DeferredAppClient from '@/components/layout/DeferredAppClient'
import StickyCtaBar from '@/components/layout/StickyCtaBar'
import QuoteScrollRuntime from '@/components/cta/QuoteScrollRuntime'
import SitePreloader, { SitePreloaderHead } from '@/components/layout/SitePreloader'
import { localSeoKeywords, siteConfig, defaultOpenGraph, defaultTwitter, websiteJsonLd, organizationJsonLd, buildLocalBusinessJsonLd, jsonLdGraph } from '@/lib/metadata'
import {
  buildGoogleTagsBootstrap,
  isValidAdsId,
  isValidGaId,
} from '@/lib/google-tags'

const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
const bingSiteVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION

const gaId = isValidGaId(process.env.NEXT_PUBLIC_GA_ID) ? process.env.NEXT_PUBLIC_GA_ID : undefined
const adsId = isValidAdsId(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID)
  ? process.env.NEXT_PUBLIC_GOOGLE_ADS_ID
  : undefined
/** Prefer Ads ID in the script URL so Google Ads scanners find AW-… in page source. */
const googleTagId = adsId || gaId
const googleTagsBootstrap = buildGoogleTagsBootstrap(gaId, adsId)

/**
 * Self-hosted fonts (Phase 7): builds must not call fonts.google.com.
 * CI Lighthouse previously failed when next/font/google could not fetch Inter.
 */
const playfair = localFont({
  src: [{ path: './fonts/PlayfairDisplay-Bold.woff2', weight: '700', style: 'normal' }],
  variable: '--font-display',
  display: 'swap',
  preload: false,
  adjustFontFallback: 'Times New Roman',
})

const inter = localFont({
  src: [
    { path: './fonts/Inter-Regular.woff2', weight: '400', style: 'normal' },
    { path: './fonts/Inter-Medium.woff2', weight: '500', style: 'normal' },
    { path: './fonts/Inter-SemiBold.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-body',
  display: 'swap',
  preload: false,
  adjustFontFallback: 'Arial',
})

export const metadata: Metadata = {
  title: {
    default: siteConfig.homeTitle,
    template: '%s | A1 Property Services',
  },
  description: siteConfig.description,
  keywords: localSeoKeywords,
  metadataBase: new URL(siteConfig.url),
  category: 'Landscaping',
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  openGraph: {
    ...defaultOpenGraph,
    title: siteConfig.homeTitle,
    description: siteConfig.description,
    url: siteConfig.url,
  },
  twitter: {
    ...defaultTwitter,
    title: siteConfig.homeTitle,
    description: siteConfig.description,
  },
  ...(googleSiteVerification || bingSiteVerification
    ? {
        verification: {
          ...(googleSiteVerification ? { google: googleSiteVerification } : {}),
          ...(bingSiteVerification ? { other: { 'msvalidate.01': bingSiteVerification } } : {}),
        },
      }
    : {}),
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#9E1B24',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const localBusinessJsonLd = buildLocalBusinessJsonLd()

  // Apply next/font CSS variables on first paint so size-adjusted fallbacks match
  // from frame 1. @font-face files still load deferred via SitePreloaderHead
  // (preload: false + rocket-fonts.css) so they do not compete with LCP.
  const fontVariables = `${playfair.variable} ${inter.variable}`

  return (
    <html lang="en" className={fontVariables} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* First-paint hero/slider space before any large inlined stylesheet parses. */}
        <style
          id="critical-hero-css"
          dangerouslySetInnerHTML={{
            __html:
              '[data-page-hero]{position:relative;min-height:max(50vh,360px);background:#0a0808}' +
              '@media (min-width:768px){[data-page-hero]{min-height:max(55vh,420px)}}' +
              '.home-hero[data-page-hero]{min-height:100vh;min-height:100svh}' +
              '.ba-slider{min-height:0}',
          }}
        />
        <SitePreloaderHead />
        <link rel="icon" href="/images/icon.webp" type="image/webp" />
        <link rel="apple-touch-icon" href="/images/icon.webp" />
        <link rel="alternate" type="application/rss+xml" title="A1 Property Services Blog" href="/feed.xml" />
        <meta name="geo.region" content="US-IA" />
        <meta name="geo.placename" content="Cedar Falls" />
        <meta name="geo.position" content="42.5364;-92.4455" />
        <meta name="ICBM" content="42.5364, -92.4455" />
        <meta name="language" content="English" />
        {googleTagId && googleTagsBootstrap ? (
          <>
            {/* Google tag URL is injected after load so it does not compete with LCP.
                AW-/G- IDs remain in page source via the inline bootstrap below. */}
            <script
              id="google-tags-bootstrap"
              dangerouslySetInnerHTML={{ __html: googleTagsBootstrap }}
            />
          </>
        ) : null}
      </head>
      <body>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <SitePreloader />
        <Navbar />
        <main
          id="main-content"
          role="main"
          className="min-w-0 pb-[calc(3.5rem+env(safe-area-inset-bottom,0px))] md:pb-0"
        >
          {children}
        </main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLdGraph(websiteJsonLd(), organizationJsonLd(), localBusinessJsonLd)),
          }}
        />
        <StickyCtaBar />
        <QuoteScrollRuntime />
        <DeferredAppClient />
      </body>
    </html>
  )
}
