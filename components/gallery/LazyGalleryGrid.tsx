'use client'

import { useEffect, useRef, useState, type ComponentType } from 'react'
import type { GalleryProject } from '@/lib/images'

type GalleryGridProps = {
  projects: GalleryProject[]
}

type GridComponent = ComponentType<GalleryGridProps>

const SKELETON_COUNT = 3

/**
 * Below-fold service/gallery shell.
 *
 * Keeps GalleryGrid → BeforeAfterSlider → image-manifest.json out of the
 * initial client graph until the section is near the viewport (or tapped).
 */
export default function LazyGalleryGrid({ projects }: GalleryGridProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [Grid, setGrid] = useState<GridComponent | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let cancelled = false
    let loaded = false
    const load = () => {
      if (loaded) return
      loaded = true
      void import('@/components/sections/GalleryGrid')
        .then((mod) => {
          if (!cancelled) setGrid(() => mod.default)
        })
        .catch((error) => {
          console.error('Failed to load gallery grid', error)
          loaded = false
        })
    }

    el.addEventListener('pointerdown', load, { once: true, passive: true })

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
        load()
        observer.disconnect()
      },
      { rootMargin: '200px' },
    )
    observer.observe(el)

    return () => {
      cancelled = true
      observer.disconnect()
      el.removeEventListener('pointerdown', load)
    }
  }, [])

  const skeletonIds = projects.slice(0, SKELETON_COUNT).map((p) => p.id)

  return (
    <div ref={ref}>
      {Grid ? (
        <Grid projects={projects} />
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 md:gap-8" aria-hidden>
          {skeletonIds.map((id) => (
            <div key={id} className="card overflow-hidden">
              <div className="aspect-[4/3] bg-neutral-200" />
              <div className="min-h-[9.5rem] p-5" />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
