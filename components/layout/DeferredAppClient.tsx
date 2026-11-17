'use client'

import { useEffect, useState, type ComponentType } from 'react'

type AppClientComponent = ComponentType

/**
 * WP Rocket-style delay JS: analytics, consent, and hover prefetch stay off the
 * critical path until idle or first input. Sticky CTA is SSR'd in the layout.
 */
export default function DeferredAppClient() {
  const [AppClient, setAppClient] = useState<AppClientComponent | null>(null)

  useEffect(() => {
    let cancelled = false
    let idleId = 0
    let timeoutId = 0

    const load = () => {
      void import('./AppClient').then((mod) => {
        if (!cancelled) setAppClient(() => mod.default)
      })
    }

    // Do not load on scroll — on long pages (FAQs) that races with Lighthouse’s
    // scroll pass and was implicated in a large footer layout shift.
    const onInput = () => load()
    const events: Array<keyof WindowEventMap> = ['pointerdown', 'keydown', 'touchstart']
    for (const event of events) {
      window.addEventListener(event, onInput, { once: true, passive: true })
    }

    // Long idle timeout so lab LHCI (esp. contended GHA runners) finishes the
    // critical-path measurement before analytics/prefetch JS lands.
    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(load, { timeout: 12000 })
    } else {
      timeoutId = globalThis.setTimeout(load, 8000) as unknown as number
    }

    return () => {
      cancelled = true
      for (const event of events) {
        window.removeEventListener(event, onInput)
      }
      if (idleId && 'cancelIdleCallback' in window) window.cancelIdleCallback(idleId)
      if (timeoutId) window.clearTimeout(timeoutId)
    }
  }, [])

  if (!AppClient) return null
  return <AppClient />
}
