import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Phone, MapPin, Images } from 'lucide-react'
import { cities, getCityBySlug } from '@/lib/cities'
import { allServices, getCityServicePageHref, getLegacyLandingPageHref, getServiceBySlug, getServiceDetailContent, serviceFaqs } from '@/lib/services'
import { generatePageMetadata, breadcrumbJsonLd, faqPageJsonLd, jsonLdGraph, siteConfig, serviceSeoOverrides, webPageJsonLd, organizationRef, howToJsonLd } from '@/lib/metadata'
import { buildCityServiceSeoFields } from '@/lib/location-service-registry'
import { buildCityServicePageContent } from '@/lib/city-service-content'
// serviceSeoOverrides supply keywords only — never descriptions (avoids /services vs /city meta clones).
import { CTA_COPY } from '@/lib/cta'
import { getComplementaryServices, getServiceRelatedContentGroups, getNearbyCitiesForPage } from '@/lib/internal-linking'
import RelatedContent from '@/components/sections/RelatedContent'
import Button from '@/components/ui/Button'
import CtaBanner from '@/components/sections/CtaBanner'
import EstimateSection from '@/components/sections/EstimateSection'
import ServiceDetailSections from '@/components/sections/ServiceDetailSections'
import PageHero from '@/components/motion/PageHero'
import FadeIn from '@/components/motion/FadeIn'
import { StaggerContainer, StaggerItem } from '@/components/motion/Stagger'
import ServiceIcon from '@/components/ui/ServiceIcon'
import FaqAccordion from '@/components/ui/FaqAccordion'

type Props = { params: Promise<{ city: string; service: string }> }

export async function generateStaticParams() {
  const params: { city: string; service: string }[] = []
  for (const city of cities) {
    for (const service of allServices) {
      if (getLegacyLandingPageHref(service.slug)) continue
      params.push({ city: city.slug, service: service.slug })
    }
  }
  return params
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: citySlug, service: serviceSlug } = await params
  const city = getCityBySlug(citySlug)
  const service = getServiceBySlug(serviceSlug)
  if (!city || !service) return {}
  // Ranking-consolidated services should not generate this route (generateStaticParams skips them).
  if (getLegacyLandingPageHref(service.slug)) return {}

  // Metadata bound to route city+service; never clone /services/{slug} override descriptions.
  const seo = serviceSeoOverrides[service.slug]
  const bound = buildCityServiceSeoFields(city.slug, service.slug)

  return generatePageMetadata({
    title: bound.title,
    description: bound.description,
    path: bound.path,
    absoluteTitle: true,
    keywords: seo?.keywords,
  })
}

export default async function CityServicePage({ params }: Props) {
  const { city: citySlug, service: serviceSlug } = await params
  const city = getCityBySlug(citySlug)
  const service = getServiceBySlug(serviceSlug)
  if (!city || !service) notFound()

  const content = buildCityServicePageContent(city, service)
  const { problems, processSteps, benefits, equipment, materials, comparisonMeta } = getServiceDetailContent(service.slug)
  const serviceFaqItems = serviceFaqs[service.slug] ?? []
  const cityFaqs = city.faqs ?? []
  const complementaryServices = getComplementaryServices(service.slug, 4)
  const relatedContentGroups = getServiceRelatedContentGroups(service.slug)
  const nearbyCities = getNearbyCitiesForPage(city.slug, 4)
  const bound = buildCityServiceSeoFields(city.slug, service.slug)
  // Every other city gets a dofollow same-service link (clears thin inbound notices).
  const allOtherCities = cities.filter((c) => c.slug !== city.slug)

  const pageTitle = bound.h1
  const pageUrl = `${siteConfig.url}${bound.path}`

  const heroSubtitle =
    content.market.verificationStatus === 'investigate'
      ? `${service.shortDesc} Requests in ${city.name} reviewed case by case from Cedar Falls. Licensed and insured.`
      : `${service.shortDesc} Serving ${city.name} and ${city.county} County from Cedar Falls. Licensed and insured.`

  const cityServiceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: pageTitle,
    serviceType: service.name,
    provider: organizationRef(),
    areaServed: {
      '@type': 'City',
      name: city.name,
      containedInPlace: {
        '@type': 'AdministrativeArea',
        name: `${city.county} County`,
        containedInPlace: { '@type': 'State', name: 'Iowa' },
      },
    },
    description: `${service.name} in ${city.name}, ${city.county} County, Iowa. ${service.shortDesc}`,
    url: pageUrl,
  }

  // Prefer service FAQs on templated pages; city-hub FAQs stay on the city hub.
  // Authored city×service pages may include city FAQs when they add local Q&A.
  const faqSource =
    content.faqMode === 'authored_and_service'
      ? [
          ...cityFaqs.map((faq) => ({ question: faq.q, answer: faq.a })),
          ...serviceFaqItems.map((faq) => ({ question: faq.question, answer: faq.answer })),
        ]
      : serviceFaqItems.map((faq) => ({ question: faq.question, answer: faq.answer }))

  const pageFaqs = faqSource.filter(
    (faq, index, list) =>
      list.findIndex((other) => other.question.toLowerCase() === faq.question.toLowerCase()) === index,
  )
  const faqJsonLd = pageFaqs.length > 0 ? faqPageJsonLd(pageFaqs) : null

  const pageSchema = webPageJsonLd({
    name: pageTitle,
    description: `${service.name} in ${city.name}, IA. ${service.shortDesc}`,
    path: `/${city.slug}/${service.slug}`,
    about: `${service.name} in ${city.name}`,
  })

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
              jsonLdGraph(
              pageSchema,
              cityServiceJsonLd,
              ...(faqJsonLd ? [faqJsonLd] : []),
              ...(processSteps.length > 0
                ? [
                    howToJsonLd(processSteps, {
                      name: `How We Deliver ${service.name}`,
                      description: `Our step-by-step process for ${service.name.toLowerCase()} projects for Iowa properties we serve.`,
                    }),
                  ]
                : []),
              breadcrumbJsonLd([
                { name: 'Home', path: '/' },
                { name: city.name, path: `/${city.slug}` },
                { name: `${service.name} in ${city.name}`, path: `/${city.slug}/${service.slug}` },
              ]),
            ),
          ),
        }}
      />

      <PageHero
        eyebrow={`${service.name} · ${city.county} County, IA`}
        title={`${service.name}|in ${city.name}`}
        subtitle={heroSubtitle}
      />

      <section className="section bg-white">
        <FadeIn className="section-inner-narrow">
          <h2 className="section-heading">{content.introHeading}</h2>
          {content.introParagraphs.map((paragraph, index) => (
            <p
              key={`${index}-${paragraph.slice(0, 40)}`}
              className={`${index === 0 ? 'mt-6' : 'mt-4'} text-lg leading-relaxed text-brand-body`}
            >
              {paragraph}
            </p>
          ))}
          {content.relatedServiceLink ? (
            <p className="mt-4 leading-relaxed text-brand-body">
              See the{' '}
              <Link
                href={content.relatedServiceLink.href}
                className="text-brand-green-800 underline underline-offset-2"
              >
                {content.relatedServiceLink.label}
              </Link>
              {content.provenance === 'authored_local'
                ? ' for related lawn and landscape care details.'
                : ' for company-wide service scope, process, and materials.'}
            </p>
          ) : null}
          <div className="mt-10 grid gap-3 sm:flex sm:flex-wrap">
            <Button href="#estimate" fullWidth className="sm:w-auto" trackLabel={`${city.name} ${service.name} Quote`}>
              Free Estimate in {city.name}
            </Button>
            <Button
              href={`tel:${siteConfig.phone}`}
              variant="outline"
              fullWidth
              className="sm:w-auto"
              trackLabel={`${city.name} ${service.name} Phone`}
            >
              <Phone size={16} />
              {siteConfig.phoneDisplay}
            </Button>
          </div>
        </FadeIn>
      </section>

      <section className="section bg-brand-stone">
        <FadeIn className="section-inner-narrow">
          <h2 className="section-heading">{content.companyPromise.heading}</h2>
          <div className="mt-6 space-y-4 leading-relaxed text-brand-body">
            {content.companyPromise.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>
        </FadeIn>
      </section>

      <ServiceDetailSections
        serviceName={service.name}
        problems={problems}
        processSteps={processSteps}
        benefits={benefits}
        equipment={equipment}
        materials={materials}
        comparisonMeta={comparisonMeta}
        locationPhrase={content.detailLocationPhrase}
      />

      <section className="section bg-white">
        <FadeIn className="section-inner-narrow">
          <h2 className="section-heading">{content.serviceArea.heading}</h2>
          <div className="mt-6 flex items-start gap-4 rounded-xl border border-black/5 bg-brand-stone p-6">
            <MapPin className="mt-0.5 h-6 w-6 shrink-0 text-brand-gold" />
            <div>
              {content.serviceArea.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 48)} className="mt-3 leading-relaxed text-brand-body first:mt-0">
                  {paragraph}
                </p>
              ))}
              <div className="mt-4">
                <Button href="#estimate" size="sm" trackLabel={`${city.name} Areas Quote`}>
                  {CTA_COPY.quote}
                </Button>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="section bg-brand-stone">
        <FadeIn className="section-inner-narrow">
          <h2 className="section-heading">{content.evidence.heading}</h2>
          {content.evidence.items.length > 0 ? (
            <ul className="mt-6 space-y-3">
              {content.evidence.items.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={item.href}
                    className="flex items-start gap-3 rounded-xl border border-black/5 bg-white p-4 transition-colors hover:border-brand-gold/40"
                  >
                    <Images className="mt-0.5 h-5 w-5 shrink-0 text-brand-gold" aria-hidden />
                    <span>
                      <span className="font-semibold text-brand-dark">{item.title}</span>
                      <span className="mt-1 block text-sm text-brand-body">{item.h1}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-6 leading-relaxed text-brand-body">{content.evidence.gapNote}</p>
          )}
          <div className="mt-6">
            <Button href="/gallery" variant="outline" size="sm" trackLabel={`${city.name} ${service.name} Gallery`}>
              Browse project gallery
            </Button>
          </div>
        </FadeIn>
      </section>

      <section className="section bg-white">
        <div className="section-inner">
          <FadeIn className="text-center">
            <p className="section-eyebrow">Also Serving</p>
            <h2 className="section-heading mt-4">Nearby Cities</h2>
          </FadeIn>
          <StaggerContainer className="stack-cta grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {nearbyCities.map((nearby) => (
              <StaggerItem key={nearby.slug}>
                <Link
                  href={getCityServicePageHref(nearby.slug, service.slug)}
                  className="card block h-full p-5 text-center transition-all hover:-translate-y-1"
                >
                  <p className="font-bold text-brand-dark">{service.name}</p>
                  <p className="text-sm text-brand-body">in {nearby.name}</p>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
          <ul className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm">
            {allOtherCities.map((nearby) => (
              <li key={`all-${nearby.slug}`}>
                <Link
                  href={getCityServicePageHref(nearby.slug, service.slug)}
                  className="text-brand-green-800 underline-offset-2 transition-colors hover:underline"
                >
                  {nearby.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {pageFaqs.length > 0 ? (
        <section className="section bg-brand-stone">
          <FadeIn className="section-inner-narrow">
            <h2 className="section-heading">{service.name} FAQ</h2>
            <div className="mt-8">
              <FaqAccordion
                items={pageFaqs.map((faq) => ({ q: faq.question, a: faq.answer }))}
              />
            </div>
          </FadeIn>
        </section>
      ) : null}

      <section className="section bg-white">
        <div className="section-inner">
          <FadeIn className="text-center">
            <h2 className="section-heading">More Services in {city.name}</h2>
          </FadeIn>
          <StaggerContainer className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {complementaryServices.map((s) => (
              <StaggerItem key={s.slug}>
                <Link
                  href={getCityServicePageHref(city.slug, s.slug)}
                  className="card block h-full p-5"
                >
                  <ServiceIcon name={s.icon} size={22} />
                  <h3 className="mt-3 font-bold text-brand-dark">{s.name}</h3>
                  <p className="mt-1 text-sm text-brand-body">{s.shortDesc}</p>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
          <div className="mt-8 text-center">
            <Button href={`/${city.slug}`} variant="outline">
              All Services in {city.name}
            </Button>
          </div>
        </div>
      </section>

      <RelatedContent groups={relatedContentGroups} />

      <EstimateSection
        formLocation={`${city.name} ${service.name}`}
        heading={`${service.name} Quote in ${city.name}`}
        description={`Tell us about your ${service.name.toLowerCase()} project in ${city.name}. We'll get back within 24 hours with clear pricing.`}
        defaultService={service.slug}
        defaultCity={city.name}
        bulletPoints={[
          `Free on-site estimates for ${city.name} addresses we can schedule`,
          'Licensed & insured Iowa contractor',
          'Response within one business day',
        ]}
      />

      <CtaBanner
        title={`Need ${service.name.toLowerCase()} in ${city.name}?`}
        description="Call or request a quote. We usually get back within 24 hours."
        quoteHref="#estimate"
      />
    </>
  )
}
