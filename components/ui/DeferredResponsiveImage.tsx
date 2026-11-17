'use client'

import { useEffect, useState } from 'react'
import ResponsiveImage from '@/components/ui/ResponsiveImage'
import { IMAGE_SIZES } from '@/lib/image-sizes'

type DeferredResponsiveImageProps = {
  src: string
  alt: string
  sizes?: string
  maxWidth?: number
  className?: string
  /** Delay before forcing reveal if the browser never goes idle. */
  timeoutMs?: number
}

/**
 * Below-fold / secondary media: wait for idle (or a short timeout) before
 * mounting the real bitmap so page-hero LCP is not contested on mobile lab.
 */
export default function DeferredResponsiveImage({
  src,
  alt,
  sizes = IMAGE_SIZES.halfCol,
  maxWidth,
  className = '',
  timeoutMs = 1200,
}: DeferredResponsiveImageProps) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false
    const start = () => {
      if (!cancelled) setReady(true)
    }
    const ric = (
      window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
        cancelIdleCallback?: (id: number) => void
      }
    ).requestIdleCallback
    if (typeof ric === 'function') {
      const id = ric(start, { timeout: timeoutMs })
      return () => {
        cancelled = true
        ;(window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback?.(id)
      }
    }
    const t = window.setTimeout(start, Math.min(400, timeoutMs))
    return () => {
      cancelled = true
      window.clearTimeout(t)
    }
  }, [timeoutMs])

  if (!ready) {
    return <div className="absolute inset-0 bg-neutral-100" aria-hidden />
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
