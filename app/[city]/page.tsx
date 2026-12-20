import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Phone, MapPin, Check, Star, ChevronRight } from 'lucide-react'
import { getCityBySlug } from '@/lib/cities'
import { isLiveCityHub, LIVE_CITY_HUB_SLUGS, SERVICE_AREA_PATH } from '@/lib/seo-consolidation'
import { generatePageMetadata, breadcrumbJsonLd, jsonLdGraph, siteConfig, webPageJsonLd, organizationRef } from '@/lib/metadata'
import { CTA_COPY } from '@/lib/cta'
import { siteImages, getCityHeroImage, getCityIntroImage, getCityWhyImage } from '@/lib/images'
import { services, hardscapeFeatures, hardscapeServices, getCityServicePageHref, getHardscapeFeatureHref, allServices } from '@/lib/services'
import { getCityTrustPoints } from '@/lib/location-service-registry'
import { getAllRelatedGroups, getProjectsForCityPage } from '@/lib/internal-linking'
import RelatedContent from '@/components/sections/RelatedContent'
import Button from '@/components/ui/Button'
import ResponsiveImage from '@/components/ui/ResponsiveImage'
import { IMAGE_SIZES } from '@/lib/image-sizes'
import CtaBanner from '@/components/sections/CtaBanner'
import EstimateSection from '@/components/sections/EstimateSection'
import HubPagePromo from '@/components/sections/HubPagePromo'
import { landscapingHubAnchor, landscapingHubPath } from '@/lib/internal-linking'
import PageHero from '@/components/motion/PageHero'
import FadeIn from '@/components/motion/FadeIn'
import { StaggerContainer, StaggerItem } from '@/components/motion/Stagger'
import FaqAccordion from '@/components/ui/FaqAccordion'
import LazyGoogleReviews from '@/components/ui/LazyGoogleReviews'

type Props = { params: Promise<{ city: string }> }

export async function generateStaticParams() {
  return LIVE_CITY_HUB_SLUGS.map((city) => ({ city }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: citySlug } = await params
  const city = getCityBySlug(citySlug)
  if (!city || !isLiveCityHub(city.slug)) return {}

  return generatePageMetadata({
    title: city.metaTitle,
    description: city.metaDescription,
    path: `/${city.slug}`,
    keywords: city.metaKeywords,
    absoluteTitle: true,
    ogImage: getCityHeroImage(city.slug) ?? '/images/local-hero-image.webp',
    ogImageAlt: `Downtown ${city.name}, Iowa`,
  })
}

const hardscapeDetailServices = [
  ...hardscapeServices,
  services.find((s) => s.slug === 'paver-driveway')!,
  services.find((s) => s.slug === 'ponds-water-features')!,
]

const hardscapeImages: Record<string, string> = {
  'retaining-walls': siteImages.hardscapeRetainingWalls,
  'paver-patio': siteImages.hardscapePaverPatio,
  'paver-driveway': siteImages.hardscapePaverDriveway,
  'ponds-water-features': siteImages.hardscapePondsWaterFeatures,
}

const trustPointIcons = {
  hq: <MapPin className="h-6 w-6" />,
  license: <Check className="h-6 w-6" />,
  reputation: <Star className="h-6 w-6" />,
} as const

export default async function CityPage({ params }: Props) {
  const { city: citySlug } = await params
  const city = getCityBySlug(citySlug)
  if (!city || !isLiveCityHub(city.slug)) notFound()

  const trustPoints = getCityTrustPoints(city).map((point) => ({
    ...point,
    icon: trustPointIcons[point.kind],
  }))

  const introImage = getCityIntroImage(city.slug)
  const whyImage = getCityWhyImage(city.slug)
  const cityProjects = getProjectsForCityPage(city.slug, 4)

  const cityJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${siteConfig.url}/${city.slug}#service`,
    name: `Landscaping in ${city.name}, IA`,
    serviceType: 'Landscaping',
    provider: organizationRef(),
    description: city.description,
    url: `${siteConfig.url}/${city.slug}`,
    areaServed: {
      '@type': 'City',
      name: city.name,
      containedInPlace: {
        '@type': 'AdministrativeArea',
        name: `${city.county} County`,
        containedInPlace: { '@type': 'State', name: 'Iowa' },
      },
    },
  }

  const pageSchema = webPageJsonLd({
    name: city.metaTitle,
    description: city.metaDescription,
    path: `/${city.slug}`,
    about: `Landscaping in ${city.name}, Iowa`,
  })

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            jsonLdGraph(
              pageSchema,
              cityJsonLd,
              breadcrumbJsonLd([
                { name: 'Home', path: '/' },
                { name: city.name, path: `/${city.slug}` },
              ]),
            ),
          ),
        }}
      />

      <PageHero
        imageSrc={getCityHeroImage(city.slug)}
        imageAlt={`Downtown ${city.name}, Iowa`}
        eyebrow={city.heroEyebrow}
        title={city.heroTitle}
        subtitle={city.heroSubtitle}
      />

      {/* Intro Section */}
      <section className="section bg-white">
        <div className="section-inner">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <FadeIn direction="left">
              <h2 className="section-heading">{city.introHeading}</h2>
              {city.introBody.map((p, i) => (
                <p key={i} className="mt-4 leading-relaxed text-brand-body">
                  {p}
                </p>
              ))}
              {city.slug === 'cedar-falls' ? (
                <p className="mt-4 leading-relaxed text-brand-body">
                  See the full list of{' '}
                  <Link
                    href={landscapingHubPath}
                    className="font-semibold text-brand-green-800 underline-offset-2 hover:text-brand-gold hover:underline"
                  >
                    {landscapingHubAnchor}
                  </Link>
                  : retaining walls, patios, lawn care, and full landscape installation.
                </p>
              ) : null}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                {city.slug === 'cedar-falls' ? (
                  <>
                    <Button href={landscapingHubPath}>
                      View Landscaping Cedar Falls
                    </Button>
                    <Button href="#estimate" variant="outline" trackLabel={`${city.name} Intro Quote`}>
                      {CTA_COPY.quote}
                    </Button>
                  </>
                ) : (
                  <>
                    <Button href="#estimate" trackLabel={`${city.name} Intro Quote`}>
                      {CTA_COPY.quote}
                    </Button>
                    <Button
                      href={`tel:${siteConfig.phone}`}
                      variant="outline"
                      trackLabel={`${city.name} Intro Phone`}
                    >
                      <Phone size={16} />
                      {siteConfig.phoneDisplay}
                    </Button>
                  </>
                )}
              </div>
            </FadeIn>
            <FadeIn direction="right" delay={0.1}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <ResponsiveImage
                  src={introImage.src}
                  alt={`${introImage.desc} in ${city.name}, Iowa`}
                  fill
                  sizes={IMAGE_SIZES.halfCol}
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {city.slug === 'cedar-falls' ? <HubPagePromo /> : null}

      {/* Signature Work */}
      <section className="section-compact relative overflow-hidden bg-brand-green-800">
        <div className="absolute inset-0" aria-hidden="true">
          <ResponsiveImage src={siteImages.serviceLandscapeInstallation} alt="Landscape installation work by A1 Property Services" fill className="opacity-20" sizes={IMAGE_SIZES.fullWidth} />
        </div>
        <div className="absolute inset-0 bg-brand-green-800/85" />
        <div className="section-inner relative">
          <FadeIn className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/80">Signature Work</p>
            <h2 className="mt-4 font-display text-3xl font-bold text-white md:text-4xl">
              Hardscaping in {city.name}
            </h2>
          </FadeIn>
          <StaggerContainer className="stack-content grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {hardscapeFeatures.map((f) => (
              <StaggerItem key={f.slug}>
                <Link
                  href={getHardscapeFeatureHref(city.slug, f.slug, f.oldHref)}
                  className="group block rounded-xl border border-white/20 bg-white/10 p-5 text-white transition-all duration-200 hover:-translate-y-1 hover:bg-white/20"
                >
                  <h3 className="text-lg font-bold">{f.name}</h3>
                  <p className="mt-1 text-sm text-white/70">{f.shortDesc}</p>
                  <span className="mt-3 flex items-center gap-1 text-xs font-semibold text-white transition-transform duration-300 group-hover:translate-x-1">
                    View Service <ChevronRight size={12} />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Specialty Hardscaping */}
      <section className="section bg-brand-stone">
        <div className="section-inner">
          <FadeIn className="text-center">
            <h2 className="section-heading">Specialty Hardscaping</h2>
            <p className="stack-lead mx-auto max-w-2xl text-brand-body">
              Retaining walls, paver patios, paver driveways, and water features built for Iowa winters.
            </p>
          </FadeIn>
          <StaggerContainer className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {hardscapeDetailServices.map((service) => (
              <StaggerItem key={service.slug}>
                <div className="card overflow-hidden">
                  <div className="card-image relative h-48">
                    <ResponsiveImage
                      src={hardscapeImages[service.slug] ?? siteImages.servicesHero}
                      alt={`${service.name} in ${city.name}, Iowa`}
                      fill
                      sizes={IMAGE_SIZES.thirdCol}
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-brand-dark">{service.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-body">
                      {service.longDesc.slice(0, 180)}&hellip;
                    </p>
                    {city.slug !== 'cedar-falls' ? (
                      <p className="mt-2 text-xs leading-relaxed text-brand-muted">
                        Serving {city.name} from our Cedar Falls crew. Full scope and quotes live on the service page.
                      </p>
                    ) : null}
                    <div className="mt-6 grid gap-2 sm:flex sm:gap-3">
                      <Button
                        href={getCityServicePageHref(city.slug, service.slug)}
                        variant="outline"
                        size="xs"
                        fullWidth
                        className="sm:w-auto"
                      >
                        {service.name} details
                      </Button>
                      <Button href="#estimate" size="xs" fullWidth className="sm:w-auto" trackLabel={`${city.name} Hardscape Quote`}>
                        {CTA_COPY.quote}
                      </Button>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* All Services in City */}
      <section className="section bg-white">
        <div className="section-inner">
          <FadeIn className="text-center">
            <p className="section-eyebrow">Full Service List</p>
            <h2 className="section-heading">All Landscaping Services in {city.name}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-brand-body">
              Lawn care, tree work, hardscaping, and seasonal maintenance in {city.name}. Pick a service to see how we handle it locally.
            </p>
          </FadeIn>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {allServices.map((service) => (
              <li key={service.slug}>
                <Link
                  href={getCityServicePageHref(city.slug, service.slug)}
                  className="flex items-center justify-between rounded-xl border border-black/[0.06] bg-white px-4 py-3.5 text-sm font-medium text-brand-dark transition-all hover:border-brand-gold/30 hover:shadow-sm"
                >
                  <span>{service.name}</span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-brand-muted" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section bg-white">
        <div className="section-inner">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <FadeIn direction="left">
              <p className="section-eyebrow">Why {city.name} Chooses A1</p>
              <h2 className="section-heading mt-4">{city.uniqueContent.heading}</h2>
              <p className="stack-lead leading-relaxed text-brand-body">
                {city.uniqueContent.body}
              </p>
              {city.introBody2.map((p, i) => (
                <p key={i} className="mt-4 leading-relaxed text-brand-body">
                  {p}
                </p>
              ))}
            </FadeIn>
            <FadeIn direction="right" delay={0.1}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <ResponsiveImage
                  src={whyImage.src}
                  alt={`${whyImage.desc} in ${city.name}, Iowa`}
                  fill
                  sizes={IMAGE_SIZES.halfCol}
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Trust Points */}
      <section className="section bg-brand-green-100">
        <div className="section-inner">
          <StaggerContainer className="grid gap-8 md:grid-cols-3">
            {trustPoints.map((point) => (
              <StaggerItem key={point.title}>
                <div className="flex items-start gap-4">
                  <div className="shrink-0 rounded-full bg-brand-green-800/10 p-3 text-brand-green-800">
                    {point.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-brand-dark">{point.title}</h3>
                    <p className="mt-1 text-sm text-brand-muted">{point.desc}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Google Reviews */}
      <LazyGoogleReviews />

      {/* Gallery / verified local projects */}
      <section className="section bg-white">
        <FadeIn className="section-inner text-center">
          <p className="section-eyebrow">See Our Work</p>
          <h2 className="section-heading mt-4">
            {cityProjects.length > 0
              ? `Verified projects in ${city.name}`
              : city.isCedarValley
                ? 'Completed Projects in Cedar Falls & Waterloo'
                : 'View Our Completed Projects'}
          </h2>
          <p className="stack-lead mx-auto max-w-2xl text-brand-body">
            {cityProjects.length > 0
              ? `Case studies tagged to ${city.name}. We only list verified local work here.`
              : city.isCedarValley
                ? `Browse before and after photos of real projects in ${city.name} and across Black Hawk County.`
                : 'Browse before and after photos of our landscaping and hardscaping projects. Local case studies appear here when verified for this city.'}
          </p>
          {cityProjects.length > 0 ? (
            <ul className="mx-auto mt-8 grid max-w-3xl gap-3 text-left sm:grid-cols-2">
              {cityProjects.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={project.url}
                    className="block rounded-xl border border-black/[0.06] bg-brand-stone px-4 py-3.5 transition-colors hover:border-brand-gold/40"
                  >
                    <span className="font-semibold text-brand-dark">{project.title}</span>
                    <span className="mt-1 block text-sm text-brand-body">{project.excerpt}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
          <Button href="/gallery" className="stack-cta">
            {CTA_COPY.viewGallery}
            <ChevronRight className="h-4 w-4" aria-hidden />
          </Button>
        </FadeIn>
      </section>

      {/* FAQ */}
      <section className="section bg-brand-stone">
        <div className="section-inner-narrow">
          <FadeIn className="text-center">
            <p className="section-eyebrow">Questions?</p>
            <h2 className="section-heading mt-4">
              Landscaping in {city.name}: FAQ
            </h2>
          </FadeIn>
          <FaqAccordion items={city.faqs} />
        </div>
      </section>

      <RelatedContent groups={getAllRelatedGroups('city', city.slug)} />

      <EstimateSection
        formLocation={`City ${city.name}`}
        heading={`Free Landscaping Quote in ${city.name}`}
        description={`Tell us about your ${city.name} project. We typically respond within 24 hours with honest pricing.`}
        defaultCity={city.name}
        bulletPoints={[
          `Free on-site estimates in ${city.name}`,
          'Licensed & insured Iowa contractor',
          'Response within one business day',
        ]}
      />

      <CtaBanner
        eyebrow="Get Started"
        title={`Got a ${city.name} project in mind?`}
        description="Call or send a few details. We typically respond within 24 hours."
        animated
        quoteHref="#estimate"
      />
      <section className="section-compact bg-white">
        <FadeIn className="section-inner-narrow text-center">
          <p className="text-brand-body">
            We also serve nearby Black Hawk County towns.{' '}
            <Link href={SERVICE_AREA_PATH} className="font-semibold text-brand-green-800 underline-offset-2 hover:underline">
              See the full service area
            </Link>
            .
          </p>
        </FadeIn>
      </section>
    </>
  )
}
