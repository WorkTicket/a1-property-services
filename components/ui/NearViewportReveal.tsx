'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

type NearViewportRevealProps = {
  children: ReactNode
  fallback?: ReactNode
  rootMargin?: string
}

/** Mount children when near the viewport so LCP is not contested by below-fold media. */
export default function NearViewportReveal({
  children,
  fallback = null,
  rootMargin = '100px',
}: NearViewportRevealProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setReady(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setReady(true)
        observer.disconnect()
      },
      { rootMargin },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [rootMargin])

  return (
    <span ref={ref} className="inline-flex h-full w-full items-center justify-center">
      {ready ? children : fallback}
    </span>
  )
}
