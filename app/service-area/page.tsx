import type { Metadata } from 'next'
import Link from 'next/link'
import { MapPin, Phone } from 'lucide-react'
import { generatePageMetadata, breadcrumbJsonLd, jsonLdGraph, siteConfig, webPageJsonLd } from '@/lib/metadata'
import { cities } from '@/lib/cities'
import { LIVE_CITY_HUB_SLUGS, REDIRECTED_CITY_HUB_SLUGS, SERVICE_AREA_PATH } from '@/lib/seo-consolidation'
import { SERVICE_AREA_LABEL } from '@/lib/service-area'
import PageHero from '@/components/motion/PageHero'
import FadeIn from '@/components/motion/FadeIn'
import Button from '@/components/ui/Button'
import EstimateSection from '@/components/sections/EstimateSection'
import CtaBanner from '@/components/sections/CtaBanner'

export const metadata: Metadata = generatePageMetadata({
  title: 'Service Area | Cedar Falls, Waterloo & Black Hawk County',
  description:
    'A1 Property Services serves Cedar Falls, Waterloo, Hudson, Evansdale, and nearby Black Hawk County towns from 503 Bergstrom Blvd. Call (319) 464-1889.',
  path: SERVICE_AREA_PATH,
  absoluteTitle: true,
})

export default function ServiceAreaPage() {
  const liveCities = LIVE_CITY_HUB_SLUGS.map((slug) => cities.find((city) => city.slug === slug)).filter(
    (city): city is NonNullable<typeof city> => Boolean(city),
  )
  const extendedCities = REDIRECTED_CITY_HUB_SLUGS.map((slug) => cities.find((city) => city.slug === slug)).filter(
    (city): city is NonNullable<typeof city> => Boolean(city),
  )

  const pageSchema = webPageJsonLd({
    name: 'Service Area | A1 Property Services',
    description: `Landscaping and hardscaping coverage for ${SERVICE_AREA_LABEL}.`,
    path: SERVICE_AREA_PATH,
    about: 'Service area',
  })

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            jsonLdGraph(
              pageSchema,
              breadcrumbJsonLd([
                { name: 'Home', path: '/' },
                { name: 'Service Area', path: SERVICE_AREA_PATH },
              ]),
            ),
          ),
        }}
      />

      <PageHero
        size="compact"
        eyebrow="Where We Work"
        title="Service Area|Cedar Falls & Waterloo"
        subtitle="Local landscaping, hardscaping, lawn care, and snow removal from our Cedar Falls shop."
      />

      <section className="section bg-white">
        <div className="section-inner-narrow">
          <FadeIn>
            <h2 className="section-heading">Primary coverage</h2>
            <p className="stack-lead text-lg leading-relaxed text-brand-body">
              A1 Property Services is based at {siteConfig.address.street}, {siteConfig.address.city},{' '}
              {siteConfig.address.state} {siteConfig.address.zip}. Crews work Cedar Falls, Waterloo, and nearby
              Black Hawk County towns on regular routes. Call {siteConfig.phoneDisplay} or request a free estimate.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {liveCities.map((city) => (
                <li key={city.slug}>
                  <Link
                    href={`/${city.slug}`}
                    className="flex items-center justify-between rounded-xl border border-black/[0.06] bg-brand-stone px-4 py-3.5 text-sm font-medium text-brand-dark transition-all hover:border-brand-gold/30"
                  >
                    <span>
                      {city.name}, IA
                      <span className="mt-1 block text-xs font-normal text-brand-muted">{city.county} County</span>
                    </span>
                    <MapPin className="h-4 w-4 text-brand-gold" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>

      <section className="section bg-brand-stone">
        <div className="section-inner-narrow">
          <FadeIn>
            <h2 className="section-heading">Extended service area</h2>
            <p className="stack-lead leading-relaxed text-brand-body">
              We also review jobs in these nearby towns from Cedar Falls. Availability depends on the season,
              route, and project type. These communities do not have separate city-by-service pages; start with a
              service page or call for a walkthrough.
            </p>
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {extendedCities.map((city) => (
                <li key={city.slug} className="rounded-xl bg-white px-4 py-3 text-sm text-brand-dark ring-1 ring-black/[0.05]">
                  {city.name}, IA · {city.county} County
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/services">Browse services</Button>
              <Button href={`tel:${siteConfig.phone}`} variant="outline">
                <Phone size={16} />
                {siteConfig.phoneDisplay}
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      <EstimateSection
        formLocation="Service Area"
        heading="Request a free estimate"
        description="Tell us the property city and the work you need. We typically respond within 24 hours."
        defaultCity="Cedar Falls"
      />
      <CtaBanner
        title="Need a crew in Black Hawk County?"
        description="Call or send a few details. We typically respond within 24 hours."
        quoteHref="#estimate"
      />
    </>
  )
}
