import type { Metadata } from 'next'
import Link from 'next/link'
import { Suspense } from 'react'
import { Phone, Mail, MapPin, Check, Star, Shield, Clock } from 'lucide-react'
import { generatePageMetadata, breadcrumbJsonLd, siteConfig, webPageJsonLd, jsonLdGraph, localBusinessRef } from '@/lib/metadata'
import { siteImages } from '@/lib/images'
import { ESTIMATE_ID } from '@/lib/cta'
import ContactQuoteForm from '@/components/cta/ContactQuoteForm'
import TrackPageEvent from '@/components/analytics/TrackPageEvent'
import FadeIn from '@/components/motion/FadeIn'
import PageHero from '@/components/motion/PageHero'
import TrackPhoneLink from '@/components/analytics/TrackPhoneLink'
import LazyGoogleMap from '@/components/ui/LazyGoogleMap'

export const metadata: Metadata = generatePageMetadata({
  title: 'Free Landscaping Quote | Cedar Falls & Waterloo, IA',
  description:
    'Request a free landscaping estimate from A1 Property Services in Cedar Falls and Waterloo, Iowa. We typically respond within 24 hours.',
  absoluteTitle: true,
  path: '/contact',
})

export default function ContactPage() {
  const pageSchema = webPageJsonLd({
    name: 'Get a Free Quote | A1 Property Services',
    description:
      'Get a free landscaping quote from A1 Property Services in Cedar Falls and Waterloo, Iowa. We typically respond within 24 hours.',
    path: '/contact',
    about: 'Contact Us',
  })

  return (
    <>
      <TrackPageEvent event="contact_page_view" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            jsonLdGraph(
              pageSchema,
              {
                '@type': 'ContactPage',
                '@id': `${siteConfig.url}/contact#contactpage`,
                url: `${siteConfig.url}/contact`,
                name: 'Get a Free Quote | A1 Property Services',
                description:
                  'Get a free landscaping quote from A1 Property Services in Cedar Falls and Waterloo, Iowa. We typically respond within 24 hours.',
                mainEntity: {
                  ...localBusinessRef(),
                  telephone: siteConfig.phone,
                  email: siteConfig.email,
                  address: {
                    '@type': 'PostalAddress',
                    streetAddress: siteConfig.address.street,
                    addressLocality: siteConfig.address.city,
                    addressRegion: siteConfig.address.state,
                    postalCode: siteConfig.address.zip,
                    addressCountry: 'US',
                  },
                },
              },
              breadcrumbJsonLd([
                { name: 'Home', path: '/' },
                { name: 'Contact', path: '/contact' },
              ]),
            ),
          ),
        }}
      />
      <PageHero
        size="compact"
        imageSrc={siteImages.contactHero}
        imageAlt="Contact A1 Property Services"
        eyebrow="Get in Touch"
        title="Get a|Free Quote"
        subtitle="Tell us about your project. We typically respond within 24 hours with a clear next step on price and scheduling."
      />

      <section className="section bg-white">
        <div className="section-inner">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Form */}
            <FadeIn direction="left">
              <h2 className="section-heading">Tell Us About Your Project</h2>
              <p className="stack-lead text-sm text-brand-body">
                Fill out the form and we typically respond within 24 hours with a free quote.
              </p>

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-brand-muted">
                <span className="flex items-center gap-1.5">
                  <Shield size={14} className="text-brand-green-700" /> Licensed &amp; Insured
                </span>
                <span className="flex items-center gap-1.5">
                  <Star size={14} className="text-brand-green-700" /> 5-Star Rated
                </span>
                <span className="flex items-center gap-1.5">
                  <Check size={14} className="text-brand-green-700" /> Free Estimates
                </span>
              </div>

              <div className="mt-6 space-y-3 text-sm leading-relaxed text-brand-body">
                <p>
                  <strong>What to expect:</strong> Share the property city, the work you want, and the best way to reach you.
                  We typically respond within 24 hours, then schedule a walkthrough for a written estimate. Most residential
                  quotes are free and no-obligation.
                </p>
                <p>
                  We are based at {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state}{' '}
                  {siteConfig.address.zip}. Call {siteConfig.phoneDisplay} during business hours if you would rather talk
                  through the project first.
                </p>
              </div>

              <div className="stack-cta" id={ESTIMATE_ID} tabIndex={-1}>
                <Suspense fallback={<div className="space-y-3" aria-hidden>
                  <div className="h-12 rounded-lg bg-black/[0.04]" />
                  <div className="h-12 rounded-lg bg-black/[0.04]" />
                  <div className="h-12 rounded-lg bg-black/[0.04]" />
                  <div className="h-12 rounded-lg bg-brand-gold/20" />
                </div>}>
                  <ContactQuoteForm />
                </Suspense>
              </div>
            </FadeIn>

            {/* Contact info + map */}
            <FadeIn direction="right" delay={0.1}>
              <div className="rounded-2xl bg-brand-stone p-8 ring-1 ring-black/[0.04]">
                <h2 className="font-display text-2xl font-bold text-brand-dark">Contact Details</h2>
                <div className="mt-6 space-y-4 text-sm text-brand-body">
                  <p className="flex items-start gap-3">
                    <Phone size={18} className="mt-0.5 shrink-0 text-brand-gold" />
                    <span>
                      <strong>Phone</strong><br />
                      <TrackPhoneLink
                        location="Contact Page"
                        className="link-touch text-brand-green-800 transition-colors hover:underline"
                      >
                        {siteConfig.phoneDisplay}
                      </TrackPhoneLink>
                    </span>
                  </p>
                  <p className="flex items-start gap-3">
                    <Mail size={18} className="mt-0.5 shrink-0 text-brand-gold" />
                    <span>
                      <strong>Email</strong><br />
                      <a href={`mailto:${siteConfig.email}`} className="text-brand-green-800 transition-colors hover:underline">
                        {siteConfig.email}
                      </a>
                    </span>
                  </p>
                  <p className="flex items-start gap-3">
                    <MapPin size={18} className="mt-0.5 shrink-0 text-brand-gold" />
                    <span>
                      <strong>Address</strong><br />
                      {siteConfig.address.street}<br />
                      {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}
                    </span>
                  </p>
                  <p className="flex items-start gap-3">
                    <Clock size={18} className="mt-0.5 shrink-0 text-brand-gold" />
                    <span>
                      <strong>Hours</strong><br />
                      {siteConfig.hours.map((block) => (
                        <span key={block.days} className="block">
                          {block.days}: {block.label}
                        </span>
                      ))}
                    </span>
                  </p>
                </div>
                <div className="mt-6 space-y-2 text-sm text-brand-body">
                  <p>
                    <strong>Service Area:</strong> Cedar Falls, Waterloo, Hudson, and Evansdale, plus nearby Black Hawk
                    County towns listed on our{' '}
                    <Link href="/service-area" className="font-semibold text-brand-green-800 underline-offset-2 hover:underline">
                      service area
                    </Link>{' '}
                    page.
                  </p>
                  <p>
                    Hours follow the schedule above. Emergency storm cleanup and commercial snow routes are confirmed when
                    you call {siteConfig.phoneDisplay}.
                  </p>
                </div>
              </div>

              <div className="mt-6 overflow-hidden rounded-2xl shadow-premium-lg ring-1 ring-black/5">
                <LazyGoogleMap title="A1 Property Services map" className="h-64 w-full" />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  )
}
