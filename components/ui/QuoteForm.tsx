'use client'

import { useEffect, useState } from 'react'
import { useForm, type FieldErrors } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { markLeadSubmitted, trackFormSubmit, trackQuoteFormView, trackPhoneCall } from '@/lib/analytics'
import { contactFormEndpoint, thankYouPath } from '@/lib/contact'
import { siteConfig } from '@/lib/metadata'
import { CTA_COPY, QUOTE_NAME_ID } from '@/lib/cta'
import { allServices } from '@/lib/services'
import Button from '@/components/ui/Button'

const quoteSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(120, 'Name is too long'),
  phone: z.string().trim().min(1, 'Phone is required').max(40, 'Phone is too long'),
  city: z.string().trim().min(1, 'City is required').max(80, 'City is too long'),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254, 'Email is too long')
    .refine((v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Enter a valid email'),
  service: z.string().trim().min(1, 'Select a service').max(80),
  details: z.string().trim().max(4000, 'Project details are too long'),
  _honey: z.string().max(0),
})

type QuoteFormData = z.infer<typeof quoteSchema>

export type QuoteFormProps = {
  variant?: 'light' | 'dark'
  /** Where this form is embedded. Used for GA4 form_location. */
  formLocation?: string
  /** Prefill Service Needed (service slug). */
  defaultService?: string
  /** Prefill City (defaults to empty unless provided). */
  defaultCity?: string
  /** Hide the service dropdown when a defaultService is set. */
  lockService?: boolean
  /**
   * Short path for landing pages: name + phone required;
   * city/service hidden when defaulted; email/details behind a toggle.
   */
  compact?: boolean
}

const serviceOptions = allServices
  .filter((s) => s.slug !== 'preservation-restoration')
  .sort((a, b) => a.name.localeCompare(b.name))

export default function QuoteForm({
  variant = 'light',
  formLocation = 'Unknown',
  defaultService = '',
  defaultCity = '',
  lockService = Boolean(defaultService),
  compact = false,
}: QuoteFormProps) {
  const isDark = variant === 'dark'
  const [serverError, setServerError] = useState('')
  const [showMore, setShowMore] = useState(!compact)
  const hideCity = compact && Boolean(defaultCity) && lockService
  const lockedServiceLabel =
    serviceOptions.find((s) => s.slug === defaultService)?.name ??
    (defaultService === 'other' ? 'Other' : null)

  const {
    register,
    handleSubmit,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormData>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      name: '',
      phone: '',
      city: defaultCity,
      email: '',
      service: defaultService,
      details: '',
      _honey: '',
    },
  })

  useEffect(() => {
    trackQuoteFormView(formLocation)
  }, [formLocation])

  const fieldErrorProps = (name: keyof QuoteFormData, errorId: string) => {
    const message = errors[name]?.message
    return {
      'aria-invalid': message ? true : undefined,
      'aria-describedby': message ? errorId : undefined,
      'aria-required':
        name === 'name' || name === 'phone' || name === 'city' || name === 'service'
          ? true
          : undefined,
    } as const
  }

  const onInvalid = (formErrors: FieldErrors<QuoteFormData>) => {
    const order: (keyof QuoteFormData)[] = ['name', 'phone', 'city', 'service', 'email', 'details']
    const first = order.find((key) => formErrors[key])
    if (first) setFocus(first)
  }

  const onSubmit = async (data: QuoteFormData) => {
    setServerError('')

    try {
      const response = await fetch(contactFormEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      const result = await response.json().catch(() => null)

      if (!response.ok || !result?.success) {
        throw new Error(
          typeof result?.message === 'string'
            ? result.message
            : 'Unable to send your request right now.',
        )
      }

      // Flag for /thank-you generate_lead (reliable conversion). Also send
      // form_submit with callback so the beacon isn't killed by the redirect.
      markLeadSubmitted(formLocation)
      trackFormSubmit('Quote Request', formLocation, {
        event_callback: () => {
          window.location.href = thankYouPath
        },
      })
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : 'Unable to send your request right now. Please call us directly.',
      )
    }
  }

  const inputClass = isDark
    ? 'form-input border-white/20 bg-white/10 text-white placeholder-white/40 hover:border-white/30 focus:bg-white/10'
    : 'form-input'

  const labelClass = isDark ? 'text-white/80' : 'text-brand-dark'
  const mutedClass = isDark ? 'text-white/50' : 'text-brand-subtle'
  const errorClass = 'text-xs text-red-500 mt-1'

  return (
    <form
      onSubmit={handleSubmit(onSubmit, onInvalid)}
      className="space-y-4"
      noValidate
      aria-busy={isSubmitting || undefined}
    >
      <input
        type="text"
        {...register('_honey')}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      {compact && lockService && lockedServiceLabel ? (
        <p className={`text-sm ${isDark ? 'text-white/70' : 'text-brand-body'}`}>
          Requesting a quote for{' '}
          <span className={`font-semibold ${isDark ? 'text-white' : 'text-brand-dark'}`}>
            {lockedServiceLabel}
          </span>
          {defaultCity ? <> in {defaultCity}</> : null}
        </p>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={QUOTE_NAME_ID} className={`mb-1.5 block text-xs font-semibold uppercase tracking-wide ${labelClass}`}>
            Full Name <span className="text-brand-gold">*</span>
          </label>
          <input
            id={QUOTE_NAME_ID}
            type="text"
            placeholder="Your name"
            autoComplete="name"
            className={inputClass}
            disabled={isSubmitting}
            {...register('name')}
            {...fieldErrorProps('name', 'quote-name-error')}
          />
          {errors.name ? (
            <p id="quote-name-error" className={errorClass} role="alert">
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="quote-phone" className={`mb-1.5 block text-xs font-semibold uppercase tracking-wide ${labelClass}`}>
            Phone <span className="text-brand-gold">*</span>
          </label>
          <input
            id="quote-phone"
            type="tel"
            placeholder="(319) 555-1234"
            autoComplete="tel"
            className={inputClass}
            disabled={isSubmitting}
            {...register('phone')}
            {...fieldErrorProps('phone', 'quote-phone-error')}
          />
          {errors.phone ? (
            <p id="quote-phone-error" className={errorClass} role="alert">
              {errors.phone.message}
            </p>
          ) : null}
        </div>
      </div>

      {hideCity ? <input type="hidden" {...register('city')} /> : null}
      {lockService && defaultService ? <input type="hidden" {...register('service')} /> : null}

      {compact && !hideCity ? (
        <div>
          <label htmlFor="quote-city" className={`mb-1.5 block text-xs font-semibold uppercase tracking-wide ${labelClass}`}>
            City <span className="text-brand-gold">*</span>
          </label>
          <input
            id="quote-city"
            type="text"
            placeholder="Cedar Falls"
            autoComplete="address-level2"
            className={inputClass}
            disabled={isSubmitting}
            {...register('city')}
            {...fieldErrorProps('city', 'quote-city-error')}
          />
          {errors.city ? (
            <p id="quote-city-error" className={errorClass} role="alert">
              {errors.city.message}
            </p>
          ) : null}
        </div>
      ) : null}

      {compact && !lockService ? (
        <div>
          <label
            htmlFor="quote-service"
            className={`mb-1.5 block text-xs font-semibold uppercase tracking-wide ${labelClass}`}
          >
            Service Needed <span className="text-brand-gold">*</span>
          </label>
          <select
            id="quote-service"
            className={inputClass}
            disabled={isSubmitting}
            {...register('service')}
            {...fieldErrorProps('service', 'quote-service-error')}
          >
            <option value="">Select a service</option>
            {serviceOptions.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name}
              </option>
            ))}
            <option value="other">Other</option>
          </select>
          {errors.service ? (
            <p id="quote-service-error" className={errorClass} role="alert">
              {errors.service.message}
            </p>
          ) : null}
        </div>
      ) : null}

      {!compact ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="quote-city" className={`mb-1.5 block text-xs font-semibold uppercase tracking-wide ${labelClass}`}>
                City <span className="text-brand-gold">*</span>
              </label>
              <input
                id="quote-city"
                type="text"
                placeholder="Cedar Falls"
                autoComplete="address-level2"
                className={inputClass}
                disabled={isSubmitting}
                {...register('city')}
                {...fieldErrorProps('city', 'quote-city-error')}
              />
              {errors.city ? (
                <p id="quote-city-error" className={errorClass} role="alert">
                  {errors.city.message}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="quote-email" className={`mb-1.5 block text-xs font-semibold uppercase tracking-wide ${labelClass}`}>
                Email Address
              </label>
              <input
                id="quote-email"
                type="email"
                placeholder="your@email.com"
                autoComplete="email"
                className={inputClass}
                disabled={isSubmitting}
                {...register('email')}
                {...fieldErrorProps('email', 'quote-email-error')}
              />
              {errors.email ? (
                <p id="quote-email-error" className={errorClass} role="alert">
                  {errors.email.message}
                </p>
              ) : null}
            </div>
          </div>

          {lockService && defaultService ? (
            <div>
              <p className={`mb-1.5 text-xs font-semibold uppercase tracking-wide ${labelClass}`}>
                Service Needed
              </p>
              <p
                className={`rounded-lg border px-4 py-3.5 text-sm ${
                  isDark
                    ? 'border-white/20 bg-white/10 text-white'
                    : 'border-black/10 bg-neutral-50 text-brand-dark'
                }`}
              >
                {lockedServiceLabel ?? defaultService}
              </p>
            </div>
          ) : (
            <div>
              <label
                htmlFor="quote-service"
                className={`mb-1.5 block text-xs font-semibold uppercase tracking-wide ${labelClass}`}
              >
                Service Needed <span className="text-brand-gold">*</span>
              </label>
              <select
                id="quote-service"
                className={inputClass}
                disabled={isSubmitting}
                {...register('service')}
                {...fieldErrorProps('service', 'quote-service-error')}
              >
                <option value="">Select a service</option>
                {serviceOptions.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name}
                  </option>
                ))}
                <option value="other">Other</option>
              </select>
              {errors.service ? (
                <p id="quote-service-error" className={errorClass} role="alert">
                  {errors.service.message}
                </p>
              ) : null}
            </div>
          )}

          <div>
            <label
              htmlFor="quote-details"
              className={`mb-1.5 block text-xs font-semibold uppercase tracking-wide ${labelClass}`}
            >
              Project Details <span className={mutedClass}>(optional)</span>
            </label>
            <textarea
              id="quote-details"
              rows={3}
              placeholder="Briefly describe your project..."
              className={`${inputClass} min-h-[96px]`}
              disabled={isSubmitting}
              {...register('details')}
            />
          </div>
        </>
      ) : (
        <>
          {!showMore ? (
            <button
              type="button"
              className={`text-sm font-semibold underline-offset-2 hover:underline ${
                isDark ? 'text-white/80' : 'text-brand-green-800'
              }`}
              onClick={() => setShowMore(true)}
            >
              Add email or project details (optional)
            </button>
          ) : (
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="quote-email"
                  className={`mb-1.5 block text-xs font-semibold uppercase tracking-wide ${labelClass}`}
                >
                  Email Address <span className={mutedClass}>(optional)</span>
                </label>
                <input
                  id="quote-email"
                  type="email"
                  placeholder="your@email.com"
                  autoComplete="email"
                  className={inputClass}
                  disabled={isSubmitting}
                  {...register('email')}
                  {...fieldErrorProps('email', 'quote-email-error')}
                />
                {errors.email ? (
                  <p id="quote-email-error" className={errorClass} role="alert">
                    {errors.email.message}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="quote-details"
                  className={`mb-1.5 block text-xs font-semibold uppercase tracking-wide ${labelClass}`}
                >
                  Project Details <span className={mutedClass}>(optional)</span>
                </label>
                <textarea
                  id="quote-details"
                  rows={3}
                  placeholder="Briefly describe your project..."
                  className={`${inputClass} min-h-[96px]`}
                  disabled={isSubmitting}
                  {...register('details')}
                />
              </div>
            </div>
          )}
        </>
      )}

      {serverError ? (
        <p className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {serverError}{' '}
          <a
            href={`tel:${siteConfig.phone}`}
            className="font-semibold underline"
            onClick={() => trackPhoneCall('Quote Form Error')}
          >
            Call {siteConfig.phoneDisplay}
          </a>{' '}
          instead.
        </p>
      ) : null}

      <Button
        type="submit"
        fullWidth
        className="justify-center"
        disabled={isSubmitting}
        aria-busy={isSubmitting || undefined}
      >
        {isSubmitting ? 'Sending...' : CTA_COPY.quote}
      </Button>

      <p className={`text-center text-xs ${isDark ? 'text-white/60' : 'text-brand-subtle'}`}>
        No spam. We&rsquo;ll respond within 1 business day.
      </p>
    </form>
  )
}
