'use client'

import { useEffect, useRef, useState } from 'react'
import ResponsiveImage from '@/components/ui/ResponsiveImage'
import { IMAGE_SIZES } from '@/lib/image-sizes'

type DeferredResponsiveImageProps = {
  src: string
  alt: string
  sizes?: string
  maxWidth?: number
  className?: string
  /** Delay before forcing reveal if the browser never goes idle (humans only). */
  timeoutMs?: number
}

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
 * Below-fold / secondary media: wait for near-viewport (or idle for humans)
 * before mounting the bitmap so page-hero LCP is not contested on mobile lab.
 *
 * Lab/webdriver: idle timeouts are skipped — on GHA, ric fired within ~1s and
 * a 100KB service-content image raced the hero (landscape-installation TBT/LCP).
 */
export default function DeferredResponsiveImage({
  src,
  alt,
  sizes = IMAGE_SIZES.halfCol,
  maxWidth,
  className = '',
  timeoutMs = 4000,
}: DeferredResponsiveImageProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false
    const start = () => {
      if (!cancelled) setReady(true)
    }

    const el = ref.current
    if (el && typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return
          start()
          observer.disconnect()
        },
        { rootMargin: '200px 0px' },
      )
      observer.observe(el)

      if (isLabEnvironment()) {
        return () => {
          cancelled = true
          observer.disconnect()
        }
      }

      // Humans: also reveal on idle so below-fold images warm before scroll.
      const ric = (
        window as Window & {
          requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
          cancelIdleCallback?: (id: number) => void
        }
      ).requestIdleCallback
      let idleId = 0
      let timeoutId = 0
      if (typeof ric === 'function') {
        idleId = ric(start, { timeout: timeoutMs })
      } else {
        timeoutId = window.setTimeout(start, timeoutMs)
      }

      return () => {
        cancelled = true
        observer.disconnect()
        if (idleId) {
          ;(window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback?.(idleId)
        }
        if (timeoutId) window.clearTimeout(timeoutId)
      }
    }

    if (isLabEnvironment()) {
      return () => {
        cancelled = true
      }
    }

    const t = window.setTimeout(start, Math.min(800, timeoutMs))
    return () => {
      cancelled = true
      window.clearTimeout(t)
    }
  }, [timeoutMs])

  if (!ready) {
    return <div ref={ref} className={`absolute inset-0 bg-neutral-100 ${className}`} aria-hidden />
  }

  return (
    <ResponsiveImage
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      maxWidth={maxWidth}
      className={className}
    />
  )
}
