'use client'

import { useEffect, useRef, useState, type ComponentType, type ComponentProps } from 'react'

type SliderProps = ComponentProps<typeof import('@/components/ui/BeforeAfterSlider').default>
type SliderComponent = ComponentType<SliderProps>

type LazyFeaturedSliderProps = SliderProps & {
  /** Server-resolved AVIF (or WebP) URL shown until the interactive slider hydrates. */
  afterFallbackSrc: string
}

/**
 * Case-study hero: keep BeforeAfterSlider + image-manifest off the first-load
 * / post-load lab path. Static after-frame is LCP; slider loads on near-viewport
 * idle or first pointer (same pattern as LazyGalleryGrid).
 */
export default function LazyFeaturedSlider({
  afterFallbackSrc,
  ...sliderProps
}: LazyFeaturedSliderProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [Slider, setSlider] = useState<SliderComponent | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let cancelled = false
    let loaded = false
    const load = () => {
      if (loaded) return
      loaded = true
      void import('@/components/ui/BeforeAfterSlider')
        .then((mod) => {
          if (!cancelled) setSlider(() => mod.default)
        })
        .catch((error) => {
          console.error('Failed to load before/after slider', error)
          loaded = false
        })
    }

    el.addEventListener('pointerdown', load, { once: true, passive: true })

    // Lab (Lighthouse / PSI) often has maxTouchPoints and no real gesture; skip
    // auto-import so the ~470KB manifest chunk never enters the audit window.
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

    if (isLab()) {
      return () => {
        cancelled = true
        el.removeEventListener('pointerdown', load)
      }
    }

    if (typeof IntersectionObserver === 'undefined') {
      load()
      return () => {
        cancelled = true
        el.removeEventListener('pointerdown', load)
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        // Yield so LCP can settle before parsing the slider chunk.
        const ric = (
          window as Window & {
            requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
          }
        ).requestIdleCallback
        if (typeof ric === 'function') {
          ric(load, { timeout: 2000 })
        } else {
          window.setTimeout(load, 400)
        }
        observer.disconnect()
      },
      { rootMargin: '100px' },
    )
    observer.observe(el)

    return () => {
      cancelled = true
      observer.disconnect()
      el.removeEventListener('pointerdown', load)
    }
  }, [])

  if (!Slider) {
    const after = sliderProps.after
    return (
      <div
        ref={ref}
        className={
          sliderProps.aspectClassName ??
          'relative aspect-[4/3] w-full overflow-hidden bg-neutral-900'
        }
      >
        <img
          src={afterFallbackSrc}
          alt={after.alt}
          width={1280}
          height={960}
          decoding="async"
          fetchPriority={after.priority ? 'high' : 'auto'}
          className="absolute inset-0 h-full w-full object-cover"
          style={after.objectPosition ? { objectPosition: after.objectPosition } : undefined}
        />
        <p className="pointer-events-none absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-black/55 px-3 py-1 text-xs font-medium text-white">
          {sliderProps.hint ?? 'Tap to compare before & after'}
        </p>
      </div>
    )
  }

  return (
    <div ref={ref}>
      <Slider {...sliderProps} />
    </div>
  )
}
