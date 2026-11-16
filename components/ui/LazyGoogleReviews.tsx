'use client'

import { useEffect, useRef, useState, type ComponentType } from 'react'

export default function LazyGoogleReviews() {
  const ref = useRef<HTMLDivElement>(null)
  const [Reviews, setReviews] = useState<ComponentType | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let cancelled = false
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        void import('@/components/ui/GoogleReviews').then((mod) => {
          if (!cancelled) setReviews(() => mod.default)
        })
        observer.disconnect()
      },
      { rootMargin: '400px' },
    )

    observer.observe(el)
    return () => {
      cancelled = true
      observer.disconnect()
    }
  }, [])

  return (
    <div ref={ref}>
      {Reviews ? (
        <Reviews />
      ) : (
        // Reserve measured final section height (mobile stacked cards ~1377px,
        // desktop 3-col ~789px) so swapping in reviews does not shove the footer (CLS).
        <section className="section bg-white" aria-hidden>
          <div className="section-inner min-h-[88rem] md:min-h-[52rem]" />
        </section>
      )}
    </div>
  )
}
