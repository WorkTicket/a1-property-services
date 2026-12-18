'use client'

import { useEffect, useRef, useSyncExternalStore } from 'react'
import Link from 'next/link'
import {
  COOKIE_CONSENT_EVENT,
  getCookieConsent,
  setCookieConsent,
  type CookieConsent,
} from '@/lib/cookie-consent'

function subscribeCookieConsent(onStoreChange: () => void) {
  window.addEventListener(COOKIE_CONSENT_EVENT, onStoreChange)
  window.addEventListener('storage', onStoreChange)
  return () => {
    window.removeEventListener(COOKIE_CONSENT_EVENT, onStoreChange)
    window.removeEventListener('storage', onStoreChange)
  }
}

export default function CookieConsentBanner() {
  const consent = useSyncExternalStore(
    subscribeCookieConsent,
    getCookieConsent,
    (): CookieConsent | null => 'accepted',
  )
  const rejectRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (consent !== null) return
    const frame = window.requestAnimationFrame(() => {
      rejectRef.current?.focus({ preventScroll: true })
    })

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        setCookieConsent('rejected')
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return
      const items = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      )
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [consent])

  if (consent !== null) return null

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-desc"
      className="fixed inset-x-0 bottom-[var(--mobile-cta-offset,0px)] z-[70] border-t border-black/[0.06] bg-white/95 p-4 shadow-[0_-16px_48px_-12px_rgba(13,13,13,0.18)] backdrop-blur-md md:bottom-0 md:p-5"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="min-w-0 flex-1">
          <p id="cookie-consent-title" className="font-display text-lg font-bold text-brand-dark">
            We use cookies
          </p>
          <p id="cookie-consent-desc" className="mt-1 text-sm leading-relaxed text-brand-body">
            We use essential cookies and privacy-friendly analytics (Google Analytics 4) to understand
            how visitors use a1pslandscape.com. Advertising cookies stay off unless you accept them.{' '}
            <Link
              href="/privacy"
              prefetch={false}
              className="font-semibold text-brand-gold underline-offset-2 hover:underline"
            >
              See our Privacy Policy
            </Link>
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-2 sm:flex-row sm:items-center">
          <button
            ref={rejectRef}
            type="button"
            onClick={() => {
              setCookieConsent('rejected')
            }}
            className="btn-ghost-dark btn-sm min-h-11"
          >
            Reject ads cookies
          </button>
          <button
            type="button"
            onClick={() => {
              setCookieConsent('accepted')
            }}
            className="btn-primary btn-sm min-h-11"
          >
            Accept ads cookies
          </button>
        </div>
      </div>
    </div>
  )
}
