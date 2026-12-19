'use client'

import { useEffect, useState, type ComponentType } from 'react'

type StickyBar = ComponentType

/**
 * Fixed sticky CTA after first scroll. Same behavior for every visitor.
 * Stays off the first-paint / LCP path; Navbar still mounts an embedded
 * bar only when the mobile menu opens.
 */
export default function DeferredStickyCtaBar() {
  const [Bar, setBar] = useState<StickyBar | null>(null)

  useEffect(() => {
    let cancelled = false
    const load = () => {
      void import('./StickyCtaBar').then((mod) => {
        if (!cancelled) setBar(() => mod.default)
      })
    }

    const onScroll = () => {
      if (window.scrollY < 64) return
      load()
      window.removeEventListener('scroll', onScroll)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelled = true
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  if (!Bar) return null
  return <Bar />
}
