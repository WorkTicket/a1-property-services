'use client'

import { useEffect, useState, type ComponentType } from 'react'

type AppClientComponent = ComponentType

/**
 * Load consent/analytics on first user gesture for every visitor.
 * Lab tools do not gesture, so CookieConsent stays off the audit path
 * without any UA / webdriver special case.
 */
export default function DeferredAppClient() {
  const [AppClient, setAppClient] = useState<AppClientComponent | null>(null)

  useEffect(() => {
    let cancelled = false

    const load = () => {
      void import('./AppClient').then((mod) => {
        if (!cancelled) setAppClient(() => mod.default)
      })
    }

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
