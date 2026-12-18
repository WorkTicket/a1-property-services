import type { Metadata } from 'next'
import Link from 'next/link'
import { Check, MapPin, Phone, Star } from 'lucide-react'
import { CTA_COPY, QUOTE_HREF } from '@/lib/cta'
import { generatePageMetadata, siteConfig, faqPageJsonLd, webPageJsonLd } from '@/lib/metadata'
import Button from '@/components/ui/Button'
import { siteImages, homepageGalleryPreview } from '@/lib/images'
import { blogPosts, getSortedPosts } from '@/lib/blog'
import RelatedContent from '@/components/sections/RelatedContent'
import FadeIn from '@/components/motion/FadeIn'
import { StaggerContainer, StaggerItem } from '@/components/motion/Stagger'
import HomeHero from '@/components/sections/HomeHero'
import HomeServices from '@/components/sections/HomeServices'
import EstimateSection from '@/components/sections/EstimateSection'
import LazyGoogleReviews from '@/components/ui/LazyGoogleReviews'
import LazyGoogleMap from '@/components/ui/LazyGoogleMap'
import StatsBar from '@/components/sections/StatsBar'
import TrackPhoneLink from '@/components/analytics/TrackPhoneLink'
import FaqAccordion from '@/components/ui/FaqAccordion'
import LazyProjectPreviewGrid from '@/components/gallery/LazyProjectPreviewGrid'

export const metadata: Metadata = generatePageMetadata({
  title: siteConfig.homeTitle,
  description: siteConfig.description,
  path: '/',
  absoluteTitle: true,
  keywords: [
    'a1 property services',
    'a1 landscaping',
    'a1 landscaping cedar falls',
    'retaining wall cedar falls',
    'paver patio cedar falls',
    'paver driveway cedar falls',
    'hardscaping cedar falls',
    'landscaping cedar falls',
    'cedar falls iowa landscaping',
    'waterloo landscaping',
    'landscaping waterloo ia',
    'black hawk county landscaping',
    'lawn care cedar falls iowa',
  ],
  ogImage: '/images/hero-background-image.webp',
  ogImageAlt: 'Aerial drone view of Cedar Falls, Iowa',
})

const trustPoints = [
  {
    icon: <MapPin className="h-6 w-6" />,
    title: 'Local & Based in Cedar Falls',
    desc: 'We live and work in Cedar Falls and Waterloo. We know Black Hawk County soil, seasons, and what lasts here.',
  },
  {
    icon: <Check className="h-6 w-6" />,
    title: 'Insured & Licensed',
    desc: 'Fully licensed Iowa contractor. Every job is insured, and we can show you proof before we start.',
  },
  {
    icon: <Star className="h-6 w-6" />,
    title: '5-Star Rated',
    desc: 'Our reputation is built on quality work and reliable service. Read what our customers say.',
  },
]

const faqItems = [
  {
    q: 'Is A1 Landscaping the same as A1 Property Services?',
    a: 'Yes. A1 Property Services is the Cedar Falls landscaping company people search as A1 Landscaping. We are the local crew for patios, retaining walls, lawn care, and full installs in Cedar Falls, Waterloo, and Black Hawk County.',
  },
  {
    q: 'How much does landscaping cost in Cedar Falls?',
    a: 'Landscaping cost in Cedar Falls depends on scope. Plantings and lawn care cost less than retaining walls or paver patios. We visit your property and give a free written estimate with clear pricing and no surprises.',
  },
  {
    q: 'Are you licensed and insured?',
    a: 'Yes. A1 Property Services is a licensed Iowa contractor with full liability insurance. We provide proof before any job starts.',
  },
  {
    q: 'How quickly can you start my project?',
    a: 'Spring hardscape schedules for retaining walls, paver patios, and driveways fill early. Call (319) 464-1889 or request a quote online. We typically respond within 24 hours and get you on the schedule.',
  },
  {
    q: 'Do you serve Waterloo and Black Hawk County?',
    a: 'Yes. We are based in Cedar Falls, Iowa (50613) and serve Waterloo, Hudson, Evansdale, Elk Run Heights, Dunkerton, La Porte City, and the rest of Black Hawk County. Call (319) 464-1889 for a free estimate.',
  },
]

const faqJsonLd = faqPageJsonLd(
  faqItems.map((faq) => ({ question: faq.q, answer: faq.a })),
)

export default function HomePage() {
  const pageSchema = webPageJsonLd({
    name: siteConfig.homeTitle,
    description: siteConfig.description,
    path: '/',
    image: '/og-image.jpg',
    about: 'A1 Landscaping and A1 Property Services in Cedar Falls, Waterloo, and Black Hawk County, Iowa',
  })

  return (
    <>
      <HomeHero />

      <StatsBar />

      <HomeServices />

      {/* HOW WE WORK */}
      <section className="section bg-white">
        <div className="section-inner">
          <FadeIn className="text-center">
            <p className="section-eyebrow">Process</p>
            <h2 className="section-heading mt-4">From Quote to Walkthrough</h2>
            <p className="stack-lead mx-auto max-w-2xl text-lg leading-relaxed text-brand-body">
              The same A1 crew scopes the job, builds it, and walks it with you — retaining walls, patios,
              lawn care, and commercial snow included.
            </p>
          </FadeIn>
          {/* Static grid — avoid client stagger motion on the LCP-critical homepage path. */}
          <div className="stack-content grid gap-8 md:grid-cols-4">
            {[
              {
                step: '01',
                title: 'On-site estimate',
                desc: 'We walk your Cedar Falls or Waterloo property, talk through goals, and put scope in writing.',
              },
              {
                step: '02',
                title: 'Clear plan',
                desc: 'Materials, drainage, and timeline — no surprise extras buried in fine print.',
              },
              {
                step: '03',
                title: 'Build for Iowa',
                desc: 'Compacted bases, drained walls, and plantings sized for clay and freeze-thaw.',
              },
              {
                step: '04',
                title: 'Walkthrough',
                desc: 'We review the finished work with you before we leave the site.',
              },
            ].map((item) => (
              <div key={item.step}>
                <p className="font-display text-sm font-bold tracking-widest text-brand-gold">{item.step}</p>
                <h3 className="mt-2 font-display text-xl font-bold text-brand-dark">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-body">{item.desc}</p>
              </div>
            ))}
          </div>
          <FadeIn className="stack-cta text-center">
            <Button href={QUOTE_HREF}>{CTA_COPY.quote}</Button>
          </FadeIn>
        </div>
      </section>

      {/* REAL PROJECT PROOF — wall/water before pairs only (other category befores were AI) */}
      <section className="section bg-brand-stone">
        <div className="section-inner">
          <FadeIn className="flex items-end justify-between">
            <div>
              <p className="section-eyebrow">Our Work</p>
              <h2 className="section-heading mt-4">Real Cedar Falls Projects</h2>
              <p className="stack-lead max-w-xl text-lg leading-relaxed text-brand-body">
                Retaining walls and water features from jobs we built — real before and after pairs. Open a
                gallery story for materials and how we built it.
              </p>
            </div>
            <Button href="/gallery" variant="outline" size="sm" className="hidden sm:inline-flex">
              View Full Gallery
            </Button>
          </FadeIn>

          <div className="stack-content">
            <LazyProjectPreviewGrid projects={homepageGalleryPreview} columns={3} />
          </div>

          <FadeIn className="stack-cta flex flex-wrap justify-center gap-3 text-sm" delay={0.05}>
            <Button href="/gallery/hillside-retaining-wall-cedar-falls" variant="outline" size="sm">
              Hillside wall story
            </Button>
            <Button href="/gallery/koi-pond-waterfall-cedar-falls" variant="outline" size="sm">
              Koi pond story
            </Button>
            <Button href="/gallery/raised-paver-patio-cedar-falls" variant="outline" size="sm">
              Raised patio story
            </Button>
          </FadeIn>

          <FadeIn className="stack-cta text-center sm:hidden" delay={0.1}>
            <Button href="/gallery" variant="outline" size="sm">View Full Gallery &rarr;</Button>
          </FadeIn>
        </div>
      </section>

      {/* ABOUT / TRUST BLOCK */}
      <section className="section bg-white">
        <div className="section-inner">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <FadeIn direction="left">
              <p className="section-eyebrow">Who We Are</p>
              <h2 className="section-heading mt-4">
                A Local Landscaping Crew in Cedar Falls &amp; Waterloo
              </h2>
              <p className="stack-lead text-lg leading-relaxed text-brand-body">
                A1 Property Services is the Cedar Falls crew that builds retaining walls, paver patios, full yard
                installs, and seasonal maintenance for Waterloo and Black Hawk County. When you hire us, you&rsquo;re
                hiring neighbors who care how your yard looks when we drive past it — the same A1 team you see on
                the job, not a rotating subcontractor list.
              </p>
              <div className="stack-cta flex flex-col gap-3 sm:flex-row">
                <Button href={QUOTE_HREF}>
                  {CTA_COPY.quote}
                </Button>
                <Button href="/about" variant="outline">
                  Our Story
                </Button>
              </div>
            </FadeIn>
            <FadeIn direction="right" delay={0.1}>
              <div className="relative aspect-[3/1] overflow-hidden">
                <img
                  src={siteImages.aboutCrew}
                  alt="A1 Property Services — proud to serve the Cedar Valley"
                  width={1024}
                  height={349}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-contain object-center"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* TRUST POINTS */}
      <section className="section bg-brand-green-100">
        <div className="section-inner">
          <StaggerContainer className="grid gap-8 md:grid-cols-3">
            {trustPoints.map((point) => (
              <StaggerItem key={point.title}>
                <div className="flex items-start gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-brand-green-800 shadow-[0_8px_24px_-12px_rgba(158,27,36,0.45)] ring-1 ring-brand-gold/10">
                    {point.icon}
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-brand-dark">{point.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-muted">{point.desc}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* GOOGLE REVIEWS */}
      <LazyGoogleReviews />

      {/* FAQ */}
      <section className="section bg-brand-stone">
        <div className="section-inner-narrow">
          <FadeIn className="text-center">
            <p className="section-eyebrow">Questions?</p>
            <h2 className="section-heading mt-4">Frequently Asked Questions</h2>
          </FadeIn>
          <FaqAccordion items={faqItems} />
        </div>
      </section>

      {/* Related Content */}
      <RelatedContent
        className="bg-white"
        eyebrow="From the Blog"
        heading="Yard Tips & Project Ideas"
        groups={[
        ...(blogPosts.length > 0 ? [{
          heading: 'Latest Articles',
          items: getSortedPosts().slice(0, 4).map(p => ({
            type: 'blog' as const,
            slug: p.slug,
            title: p.title,
            excerpt: p.excerpt,
            url: `/blog/${p.slug}`,
            relevance: 5,
          })),
        }] : []),
      ]} />

      <EstimateSection formLocation="Homepage" />

      {/* MAP + CONTACT */}
      <section className="section bg-white">
        <div className="section-inner">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="section-eyebrow">Find Us</p>
              <h2 className="section-heading mt-4">Serving Cedar Falls, Waterloo &amp; Black Hawk County</h2>
              <p className="stack-lead text-lg leading-relaxed text-brand-body">
                A1 Property Services is a locally owned and operated{' '}
                <Link
                  href="/landscaping-services-in-cedar-falls"
                  className="text-brand-green-800 underline underline-offset-2 transition-colors hover:text-brand-gold"
                >
                  landscaping company
                </Link>{' '}
                based in Cedar Falls, Iowa (50613). We serve Waterloo and Black Hawk County homeowners, including Hudson, Evansdale, Elk Run Heights, Dunkerton, and La Porte City.
              </p>
              <div className="stack-cta space-y-3 text-sm text-brand-body">
                <p className="flex items-center gap-2">
                  <MapPin size={16} className="text-brand-gold shrink-0" />
                  <span>503 Bergstrom Blvd, Cedar Falls, IA 50613</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone size={16} className="text-brand-gold shrink-0" />
                  <TrackPhoneLink
                    location="Homepage Map"
                    className="link-touch text-brand-green-800 transition-colors hover:underline"
                  >
                    {siteConfig.phoneDisplay}
                  </TrackPhoneLink>
                </p>
              </div>
            </div>
            <div className="relative min-h-[320px] overflow-hidden rounded-2xl shadow-premium-lg ring-1 ring-black/5 md:min-h-[420px] lg:h-full">
              <LazyGoogleMap className="absolute inset-0 h-full w-full min-h-[320px] md:min-h-[420px]" />
            </div>
          </div>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
    </>
  )
}
