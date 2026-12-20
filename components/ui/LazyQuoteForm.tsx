'use client'

import { useEffect, useRef, useState, type ComponentType } from 'react'
import type { QuoteFormProps } from '@/components/ui/QuoteForm'
import { CTA_COPY, ESTIMATE_HASH, QUOTE_INTENT_EVENT } from '@/lib/cta'

type LazyQuoteFormProps = QuoteFormProps & {
  /** Load immediately. Use on the dedicated contact page. */
  eager?: boolean
}

/**
 * Height-stable visual shell (no real inputs).
 *
 * Root cause of PSI ~0.43 footer CLS: IntersectionObserver loaded QuoteForm
 * mid-scroll under Slow 4G; skeleton→form height change shoved the footer.
 * Do not reintroduce IO-based preload for this component.
 */
function QuoteFormPlaceholder({
  compact = false,
  lockService = false,
  defaultCity = '',
  variant = 'light',
}: Pick<QuoteFormProps, 'compact' | 'lockService' | 'defaultCity' | 'variant'>) {
  const isDark = variant === 'dark'
  // Keep placeholder text ≥4.5:1 (PSI color-contrast failed on muted shells).
  const inputClass = isDark
    ? 'form-input border-white/20 bg-white/10 text-white/80'
    : 'form-input text-brand-body'
  const labelClass = isDark ? 'text-white/80' : 'text-brand-dark'
  const showCity = !(compact && defaultCity && lockService)
  const showService = !(compact && lockService)

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <span className={`mb-1.5 block text-xs font-semibold uppercase tracking-wide ${labelClass}`}>
            Full Name <span className="text-brand-gold">*</span>
          </span>
          <div className={`${inputClass} flex min-h-[48px] items-center`}>Your name</div>
        </div>
        <div>
          <span className={`mb-1.5 block text-xs font-semibold uppercase tracking-wide ${labelClass}`}>
            Phone <span className="text-brand-gold">*</span>
          </span>
          <div className={`${inputClass} flex min-h-[48px] items-center`}>Your phone number</div>
        </div>
      </div>

      {compact && showCity ? (
        <div>
          <span className={`mb-1.5 block text-xs font-semibold uppercase tracking-wide ${labelClass}`}>
            City <span className="text-brand-gold">*</span>
          </span>
          <div className={`${inputClass} flex min-h-[48px] items-center`}>
            {defaultCity || 'Cedar Falls'}
          </div>
        </div>
      ) : null}

      {compact && showService ? (
        <div>
          <span className={`mb-1.5 block text-xs font-semibold uppercase tracking-wide ${labelClass}`}>
            Service Needed <span className="text-brand-gold">*</span>
          </span>
          <div className={`${inputClass} flex min-h-[48px] items-center`}>Select a service</div>
        </div>
      ) : null}

      {compact ? (
        <p className={`text-sm font-semibold ${isDark ? 'text-white/80' : 'text-brand-green-800'}`}>
          Add email or project details (optional)
        </p>
      ) : null}

      <div className="pt-1">
        <div className="btn-primary pointer-events-none w-full text-center">{CTA_COPY.estimate}</div>
      </div>
    </div>
  )
}

export default function LazyQuoteForm({ eager = false, ...props }: LazyQuoteFormProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [Form, setForm] = useState<ComponentType<QuoteFormProps> | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let cancelled = false
    let loaded = false
    const load = () => {
      if (loaded) return
      loaded = true
      void import('@/components/ui/QuoteForm').then((mod) => {
        if (!cancelled) setForm(() => mod.default)
      })
    }

    if (eager || window.location.hash === ESTIMATE_HASH) load()

    const onIntent = () => load()
    window.addEventListener(QUOTE_INTENT_EVENT, onIntent)

    // Gesture only — never IntersectionObserver (PSI filmstrip scroll).
    const onActivate = () => load()
    el.addEventListener('pointerdown', onActivate, { once: true, passive: true })

    return () => {
      cancelled = true
      window.removeEventListener(QUOTE_INTENT_EVENT, onIntent)
      el.removeEventListener('pointerdown', onActivate)
    }
  }, [eager])

  // Fixed height (not min-height): even if QuoteForm mounts taller under PSI
  // font metrics, the card cannot grow and shove the footer.
  const lockedH =
    props.compact && !props.lockService ? 640 : props.compact ? 448 : 704

  return (
    <div
      ref={ref}
      className="overflow-hidden"
      style={{ height: lockedH, minHeight: lockedH }}
    >
      {Form ? (
        <Form {...props} />
      ) : (
        <QuoteFormPlaceholder
          compact={props.compact}
          lockService={props.lockService}
          defaultCity={props.defaultCity}
          variant={props.variant}
        />
      )}
    </div>
  )
}
