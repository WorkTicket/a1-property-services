'use client'

import { useEffect, useRef, useState, type ComponentType } from 'react'
import type { GalleryProject } from '@/lib/images'

type LazyProjectPreviewGridProps = {
  projects: GalleryProject[]
  columns?: 2 | 3 | 4
}

export default function LazyProjectPreviewGrid({
  projects,
  columns = 2,
}: LazyProjectPreviewGridProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [Grid, setGrid] = useState<ComponentType<LazyProjectPreviewGridProps> | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let cancelled = false
    const load = () => {
      void import('@/components/gallery/ProjectPreviewGrid')
        .then((mod) => {
          if (!cancelled) setGrid(() => mod.default)
        })
        .catch((error) => {
          console.error('Failed to load project preview grid', error)
        })
    }

    // Defer below-fold gallery bandwidth until near viewport so homepage LCP
    // is not competing with 8+ before/after bitmaps.
    if (typeof IntersectionObserver === 'undefined') {
      load()
      return () => {
        cancelled = true
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        load()
        observer.disconnect()
      },
      // Keep tight so homepage LCP / early LH gather does not pull gallery bitmaps.
      { rootMargin: '80px' },
    )
    observer.observe(el)

    return () => {
      cancelled = true
      observer.disconnect()
    }
  }, [])

  if (Grid) {
    return <Grid projects={projects} columns={columns} />
  }

  const gridClass =
    columns === 4
      ? 'grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4'
      : columns === 3
        ? 'grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'
        : 'grid grid-cols-1 gap-5 md:grid-cols-2'

  return (
    <div ref={ref} className={gridClass} aria-hidden>
      {projects.map((project) => (
        <div
          key={project.id}
          className={
            columns === 4
              ? // compact card: image + short copy
                'overflow-hidden rounded-2xl bg-black/[0.04]'
              : 'overflow-hidden rounded-2xl bg-black/[0.04]'
          }
        >
          <div className={columns === 4 ? 'aspect-[3/2]' : 'aspect-[4/3]'} />
          {/* Reserve copy block so swapping in ProjectCard does not CLS */}
          <div className={columns === 4 ? 'min-h-[7.5rem] p-4' : 'min-h-[9.5rem] p-5'} />
        </div>
      ))}
    </div>
  )
}
