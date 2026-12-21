import type { Metadata } from 'next'
import Link from 'next/link'
import { generatePageMetadata, breadcrumbJsonLd, jsonLdGraph, webPageJsonLd, faqPageJsonLd } from '@/lib/metadata'
import { getFaqPageServices, servicesHubFaqs, getServicePageHref } from '@/lib/services'
import { getServiceLinksForFaq } from '@/lib/internal-linking'
import { siteImages } from '@/lib/images'
import RelatedContent from '@/components/sections/RelatedContent'
import FaqSectionCta from '@/components/sections/FaqSectionCta'
import EstimateSection from '@/components/sections/EstimateSection'
import PageHero from '@/components/motion/PageHero'
import FaqAccordion from '@/components/ui/FaqAccordion'

export const metadata: Metadata = generatePageMetadata({
  title: 'Landscaping FAQs',
  description:
    'Frequently asked questions about landscaping, hardscaping, lawn care, and property services in Cedar Falls, Waterloo, and Black Hawk County, Iowa.',
  path: '/faqs',
})

export default function FaqsPage() {
  const faqPageServices = getFaqPageServices()

  const pageSchema = webPageJsonLd({
    name: 'Landscaping FAQs | A1 Property Services',
    description: 'Frequently asked questions about landscaping, hardscaping, lawn care, and property services in Cedar Falls, Waterloo, and Black Hawk County, Iowa.',
    path: '/faqs',
    about: 'Landscaping FAQs',
  })

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            jsonLdGraph(
              pageSchema,
              faqPageJsonLd(servicesHubFaqs),
              breadcrumbJsonLd([
                { name: 'Home', path: '/' },
                { name: 'FAQs', path: '/faqs' },
              ]),
            ),
          ),
        }}
      />

      <PageHero
        imageSrc={siteImages.faqsHero}
        imageAlt="Manicured Cedar Falls backyard with stone patio and garden beds"
        eyebrow="Questions"
        title="Landscaping|FAQs"
        subtitle="Timelines, pricing, and what actually happens on a Cedar Falls or Waterloo job."
      />

      <section className="section-compact bg-white">
        <div className="section-inner-narrow">
          <p className="text-lg leading-relaxed text-brand-body">
            Jump to a service for the nitty-gritty, or start with the general questions people ask before they hire us in Cedar Falls, Waterloo, and Black Hawk County.
            For checklists and planning extras, see the{' '}
            <Link href="/resources" className="font-semibold text-brand-green-800 underline-offset-2 hover:underline">
              landscaping resources
            </Link>{' '}
            library.
          </p>
          <div className="stack-cta flex flex-wrap gap-3">
            {faqPageServices.map((s) => (
              <Link
                key={s.slug}
                href={`/faqs#${s.slug}`}
                className="rounded-full border border-brand-green-700/30 bg-brand-green-100 px-4 py-2 text-sm font-medium text-brand-green-800 transition-colors hover:bg-brand-green-700 hover:text-white"
              >
                {s.name}
              </Link>
            ))}
            <Link
              href="#estimate"
              className="rounded-full border border-brand-green-700 bg-brand-green-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-green-800"
            >
              Ask a Question
            </Link>
          </div>
        </div>
      </section>

      <section className="section bg-brand-stone">
        <div className="section-inner-narrow">
          <h2 className="section-heading">General Landscaping FAQs</h2>
          <FaqAccordion items={servicesHubFaqs.map((faq) => ({ q: faq.question, a: faq.answer }))} />
          <FaqSectionCta
            learnMoreHref="/services"
            learnMoreLabel="Learn More About Our Services"
          />
        </div>
      </section>

      <section className="section bg-white">
        <div className="section-inner-narrow">
          <h2 className="section-heading">Service FAQs</h2>
          <p className="stack-lead text-brand-body">
            Detailed answers for each service live on that service page, so this index stays focused on the questions
            people ask before they hire us.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {faqPageServices.map((service) => (
              <li key={service.slug} id={service.slug}>
                <Link
                  href={getServicePageHref(service.slug)}
                  className="flex items-center justify-between rounded-xl border border-black/[0.06] bg-brand-stone px-4 py-3.5 text-sm font-medium text-brand-dark transition-all hover:border-brand-gold/30"
                >
                  <span>{service.name} FAQs</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <RelatedContent groups={[{
        heading: 'Our Services',
        items: getServiceLinksForFaq(6),
      }]} />

      <EstimateSection
        formLocation="FAQs"
        heading="Still Have Questions?"
        description="Send us your project details and we'll follow up with answers and a free estimate."
        defaultCity="Cedar Falls"
      />
    </>
  )
}
