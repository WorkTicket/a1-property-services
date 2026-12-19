'use client'

import { useEffect, useRef, useState, type ComponentType, type ComponentProps } from 'react'

type SliderProps = ComponentProps<typeof import('@/components/ui/BeforeAfterSlider').default>
type SliderComponent = ComponentType<SliderProps>

type LazyFeaturedSliderProps = SliderProps & {
  afterFallbackSrc: string
  beforeFallbackSrc: string
}

/**
 * Case-study hero: initial HTML is a static before/after pair with labels.
 * Interactive slider (and image-manifest chunk) loads on tap/keyboard — same
 * for every visitor. No lab/UA detection.
 */
export default function LazyFeaturedSlider({
  afterFallbackSrc,
  beforeFallbackSrc,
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
    el.addEventListener('keydown', load, { once: true })
    el.addEventListener('focusin', load, { once: true })

    return () => {
      cancelled = true
      el.removeEventListener('pointerdown', load)
      el.removeEventListener('keydown', load)
      el.removeEventListener('focusin', load)
    }
  }, [])

  if (!Slider) {
    const after = sliderProps.after
    const before = sliderProps.before
    return (
      <div
        ref={ref}
        className={
          sliderProps.aspectClassName ??
          'relative aspect-[4/3] w-full overflow-hidden bg-neutral-900'
        }
        tabIndex={0}
        role="group"
        aria-label={`${before.alt}. ${after.alt}. Activate to compare before and after.`}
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
        <div
          className="absolute inset-0 [transform:translateZ(0)]"
          style={{ clipPath: 'inset(0 50% 0 0)' }}
        >
          <img
            src={beforeFallbackSrc}
            alt={before.alt}
            width={1280}
            height={960}
            decoding="async"
            fetchPriority="low"
            className="absolute inset-0 h-full w-full object-cover saturate-[0.75]"
            style={before.objectPosition ? { objectPosition: before.objectPosition } : undefined}
          />
        </div>
        <span className="pointer-events-none absolute bottom-3 left-3 z-20 rounded-md bg-black/60 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-white">
          Before
        </span>
        <span className="pointer-events-none absolute bottom-3 right-3 z-20 rounded-md bg-black/60 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-white">
          After
        </span>
        <div
          className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_10px_rgba(0,0,0,0.45)]"
          aria-hidden
        />
      </div>
    )
  }

  return (
    <div ref={ref}>
      <Slider {...sliderProps} />
    </div>
  )
}
