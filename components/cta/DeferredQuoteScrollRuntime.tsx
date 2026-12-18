'use client'

import { useEffect, useState, type ComponentType } from 'react'

type Runtime = ComponentType

/** Mount quote-hash scroll helper after window `load` to keep first paint lean. */
export default function DeferredQuoteScrollRuntime() {
  const [Runtime, setRuntime] = useState<Runtime | null>(null)

  useEffect(() => {
    let cancelled = false
    const load = () => {
      void import('./QuoteScrollRuntime').then((mod) => {
        if (!cancelled) setRuntime(() => mod.default)
      })
    }

    if (document.readyState === 'complete') {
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

  if (!Runtime) return null
  return <Runtime />
}
