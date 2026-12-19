'use client'

import { useEffect, useState, type ComponentType } from 'react'

type Runtime = ComponentType

/** Mount quote-hash helper on first click/hash — same for every visitor. */
export default function DeferredQuoteScrollRuntime() {
  const [Runtime, setRuntime] = useState<Runtime | null>(null)

  useEffect(() => {
    let cancelled = false
    const load = () => {
      void import('./QuoteScrollRuntime').then((mod) => {
        if (!cancelled) setRuntime(() => mod.default)
      })
    }

    if (window.location.hash === '#estimate') {
      load()
      return () => {
        cancelled = true
      }
    }

    const onClick = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return
      const anchor = target.closest('a[href]')
      if (!(anchor instanceof HTMLAnchorElement)) return
      const href = anchor.getAttribute('href') || ''
      if (href.includes('#estimate') || href.endsWith('#estimate')) load()
    }

    document.addEventListener('click', onClick, true)
    return () => {
      cancelled = true
      document.removeEventListener('click', onClick, true)
    }
  }, [])

  if (!Runtime) return null
  return <Runtime />
}
