import { Check, Phone } from 'lucide-react'
import { siteConfig } from '@/lib/metadata'
import TrackPhoneLink from '@/components/analytics/TrackPhoneLink'
import LazyQuoteForm from '@/components/ui/LazyQuoteForm'
import QuoteFormCard from '@/components/cta/QuoteFormCard'

type EstimateSectionProps = {
  /** GA4 form_location label */
  formLocation: string
  heading?: string
  description?: string
  /** Prefill Service Needed (service slug). */
  defaultService?: string
  /** Prefill City. */
  defaultCity?: string
  bulletPoints?: string[]
  compact?: boolean
}

const DEFAULT_BULLETS = [
  'Free on-site estimates in Cedar Falls, Waterloo & Black Hawk County',
  'Licensed & insured Iowa contractor',
  'Response within one business day',
]

export default function EstimateSection({
  formLocation,
  heading = 'Want a Quote on Your Project?',
  description =
    'Tell us about your project. We typically respond within 24 hours with honest, upfront pricing.',
  defaultService = '',
  defaultCity = '',
  bulletPoints = DEFAULT_BULLETS,
  compact = true,
}: EstimateSectionProps) {
  return (
    <section className="section bg-brand-stone">
      <div className="section-inner relative">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="section-eyebrow">Get Started</p>
            <h2 className="section-heading mt-4">{heading}</h2>
            <p className="stack-lead text-lg leading-relaxed text-brand-body">{description}</p>
            <ul className="stack-cta space-y-4">
              {bulletPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-brand-body">
                  <Check size={18} className="mt-0.5 shrink-0 text-brand-gold" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
            <TrackPhoneLink
              location={`Estimate ${formLocation}`}
              className="stack-cta inline-flex items-center gap-2 text-sm font-semibold text-brand-dark transition-colors hover:text-brand-gold"
            >
              <Phone size={16} className="text-brand-gold" aria-hidden />
              Or call {siteConfig.phoneDisplay}
            </TrackPhoneLink>
          </div>

          <QuoteFormCard>
            <h3 className="font-display text-xl font-bold text-brand-dark">Request a Free Quote</h3>
            <p className="mt-1 text-sm text-brand-muted">
              Name and phone are enough. We&rsquo;ll take it from there.
            </p>
            {/*
              Server-owned height lock: PSI Slow 4G was expanding this card and
              shoving footer.bg-brand-dark (~0.43 CLS). Keep overflow clipped so
              even a late QuoteForm mount cannot change document flow.
            */}
            <div className="mt-6 h-[40rem] overflow-hidden lg:h-[36rem]">
              <LazyQuoteForm
                variant="light"
                formLocation={formLocation}
                defaultService={defaultService}
                defaultCity={defaultCity}
                compact={compact}
              />
            </div>
          </QuoteFormCard>
        </div>
      </div>
    </section>
  )
}
