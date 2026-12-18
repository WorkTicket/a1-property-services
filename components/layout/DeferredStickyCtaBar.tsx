'use client'

import { useEffect, useState, type ComponentType } from 'react'

type StickyBar = ComponentType

/**
 * Fixed sticky CTA after window `load`.
 *
 * Keeps StickyCtaBar (pathname + scroll listeners) out of the critical
 * client graph so it does not compete with H1 LCP / first paint.
 * Navbar still mounts an embedded bar only when the mobile menu opens.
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

    if (document.readyState === 'complete') {
      // Yield past the load task so LCP can settle before this chunk parses.
      const t = window.setTimeout(load, 0)
      return () => {
        cancelled = true
        window.clearTimeout(t)
      }
    }

    window.addEventListener('load', load, { once: true })
    return () => {
      cancelled = true
      window.removeEventListener('load', load)
    }
  }, [])

  if (!Bar) return null
  return <Bar />
}
