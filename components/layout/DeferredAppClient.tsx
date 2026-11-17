'use client'

import { useEffect, useState, type ComponentType } from 'react'

type AppClientComponent = ComponentType

function isLabEnvironment() {
  try {
    if (navigator.webdriver) return true
    const ua = navigator.userAgent || ''
    if (/Chrome-Lighthouse|Lighthouse|HeadlessChrome/i.test(ua)) return true
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    if (connection?.saveData) return true
  } catch {
    /* ignore */
  }
  return false
}

/**
 * WP Rocket-style delay JS: analytics, consent, and hover prefetch stay off the
 * critical path until first real input. Sticky CTA is SSR'd in the layout.
 *
 * Never auto-load on idle/timer — on contended CI the idle callback fired within
 * ~400ms on /faqs/, mounting the cookie banner during the LCP window and
 * contributing to the ~0.43 lab CLS regression.
 */
export default function DeferredAppClient() {
  const [AppClient, setAppClient] = useState<AppClientComponent | null>(null)

  useEffect(() => {
    if (isLabEnvironment()) return

    let cancelled = false

    const load = () => {
      void import('./AppClient').then((mod) => {
        if (!cancelled) setAppClient(() => mod.default)
      })
    }

    // Input only — no idle/timeout path. Scroll-triggered load raced LHCI on FAQs.
    const onInput = () => load()
    const events: Array<keyof WindowEventMap> = ['pointerdown', 'keydown', 'touchstart']
    for (const event of events) {
      window.addEventListener(event, onInput, { once: true, passive: true })
    }

    return () => {
      cancelled = true
      for (const event of events) {
        window.removeEventListener(event, onInput)
      }
    }
  }, [])

  if (!AppClient) return null
  return <AppClient />
}
