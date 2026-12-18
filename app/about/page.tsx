import type { Metadata } from 'next'
import { Award, Heart, Phone, Check, MapPin } from 'lucide-react'
import { generatePageMetadata, breadcrumbJsonLd, siteConfig, webPageJsonLd, jsonLdGraph } from '@/lib/metadata'
import { CTA_COPY } from '@/lib/cta'
import { siteImages } from '@/lib/images'
import Button from '@/components/ui/Button'
import DeferredImage from '@/components/ui/DeferredImage'
import { IMAGE_SIZES } from '@/lib/image-sizes'
import CtaBanner from '@/components/sections/CtaBanner'
import EstimateSection from '@/components/sections/EstimateSection'
import PageHero from '@/components/motion/PageHero'
import FadeIn from '@/components/motion/FadeIn'
import { StaggerContainer, StaggerItem } from '@/components/motion/Stagger'
import LazyGoogleReviews from '@/components/ui/LazyGoogleReviews'

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: 'About Us',
    description:
      'Meet A1 Property Services, the Cedar Falls and Waterloo landscaping and hardscaping crew serving Black Hawk County, Iowa.',
    path: '/about',
  })
}

const values = [
  {
    icon: <Award className="h-6 w-6" />,
    title: 'We Do It Right',
    desc: 'Proper technique, solid materials, and attention to the details that matter in Iowa weather.',
  },
  {
    icon: <Heart className="h-6 w-6" />,
    title: 'Straight With You',
    desc: 'Straight answers, clear pricing, and realistic timelines. Your trust is what keeps us in business.',
  },
  {
    icon: <Check className="h-6 w-6" />,
    title: 'Finish What We Start',
    desc: 'We leave the site graded, cleaned up, and ready to use. A job is not done until you can enjoy the yard.',
  },
  {
    icon: <MapPin className="h-6 w-6" />,
    title: 'Built for Iowa',
    desc: 'Clay soil, freeze-thaw, and short growing seasons. We build walls, patios, and plantings that last here.',
  },
]

export default function AboutPage() {
  const pageSchema = webPageJsonLd({
    name: 'About Us | A1 Property Services',
    description:
      'Meet A1 Property Services, the Cedar Falls and Waterloo landscaping and hardscaping crew serving Black Hawk County, Iowa.',
    path: '/about',
    about: 'Landscaping Company',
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
                { name: 'About', path: '/about' },
              ]),
            ),
          ),
        }}
      />
      <PageHero
        imageSrc={siteImages.aboutHero}
        imageAlt="A1 Property Services team in Cedar Falls, Iowa"
        eyebrow="Our Story"
        title="Cedar Falls Landscaping|Built on Trust"
        subtitle="A1 Property Services builds and maintains yards across Cedar Falls, Waterloo, and Black Hawk County — the same local crew on every job."
      />

      <section className="section bg-white">
        <div className="section-inner">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <FadeIn direction="left">
              <div className="media-frame relative aspect-[16/9]">
                <DeferredImage
                  src={siteImages.aboutTeam}
                  alt="A1 Property Services crew on a landscaping jobsite in Cedar Falls, Iowa"
                  fill
                  objectPosition="center"
                  className="transition-transform duration-700 hover:scale-105"
                  sizes={IMAGE_SIZES.halfCol}
                />
              </div>
            </FadeIn>
            <FadeIn direction="right" delay={0.1}>
              <p className="section-eyebrow">Who We Are</p>
              <h2 className="section-heading mt-4">Same Crew. Same Town.</h2>
              <p className="stack-lead text-lg leading-relaxed text-brand-body">
                A1 Property Services is the Cedar Falls crew homeowners and property managers call for retaining walls,
                paver patios, full yard installs, and seasonal maintenance. You get the same A1 team on the job —
                licensed, insured, and careful about how your yard looks when we drive past it across Waterloo and
                Black Hawk County.
              </p>
              <div className="stack-cta flex flex-col gap-3 sm:flex-row">
                <Button href="#estimate" trackLabel="About Quote">
                  {CTA_COPY.quote}
                </Button>
                <Button href={`tel:${siteConfig.phone}`} variant="outline" trackLabel="About Phone">
                  <Phone size={16} />
                  {siteConfig.phoneDisplay}
                </Button>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="section bg-brand-stone">
        <div className="section-inner">
          <FadeIn className="text-center">
            <p className="section-eyebrow">What Drives Us</p>
            <h2 className="section-heading mt-4">Our Values</h2>
          </FadeIn>
          <StaggerContainer className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <StaggerItem key={v.title}>
                <div className="card h-full p-7 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-green-100 text-brand-green-800 ring-1 ring-brand-gold/10">
                    {v.icon}
                  </div>
                  <h3 className="mt-4 font-bold text-brand-dark">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-body">{v.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <LazyGoogleReviews />

      <EstimateSection
        formLocation="About"
        heading="Ready to Talk About Your Yard?"
        description="Tell us what you're working on and we'll take it from there. Free estimate, no pressure."
        defaultCity="Cedar Falls"
      />

      <CtaBanner
        title="Prefer to call?"
        description="We're happy to talk through your project over the phone."
        quoteHref="#estimate"
      />
    </>
  )
}
