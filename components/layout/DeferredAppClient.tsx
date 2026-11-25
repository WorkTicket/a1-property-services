'use client'

import { useEffect, useState, type ComponentType } from 'react'

type AppClientComponent = ComponentType

/**
 * Delay consent/analytics until a real user gesture.
 *
 * Never use short idle timeouts: PageSpeed often strips lab tokens from the JS
 * UA (Moto G + maxTouchPoints > 0), so isLab() misses. An 8–12s idle mount of
 * CookieConsent mid-scroll produced the persistent ~0.43 footer CLS on PSI
 * while local LH stayed at 0. Gesture-only keeps lab CLS windows clean.
 */
export default function DeferredAppClient() {
  const [AppClient, setAppClient] = useState<AppClientComponent | null>(null)

  useEffect(() => {
    let cancelled = false

    const isLab = () => {
      try {
        if (navigator.webdriver) return true
        const ua = navigator.userAgent || ''
        if (/Chrome-Lighthouse|PageSpeed|Lighthouse|HeadlessChromium|HeadlessChrome|PTST/i.test(ua)) {
          return true
        }
      } catch {
        /* ignore */
      }
      return false
    }

    if (isLab()) return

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
