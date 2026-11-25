'use client'

import { useEffect, useRef, useState, type ComponentType } from 'react'
import type { GalleryProject } from '@/lib/images'
import { cn } from '@/lib/utils'

type ProjectPreviewGridProps = {
  projects: GalleryProject[]
  columns?: 2 | 3 | 4
}

type GridComponent = ComponentType<ProjectPreviewGridProps>

/** Cap preview count so skeleton and hydrated grid always match height. */
function previewCount(columns: 2 | 3 | 4) {
  if (columns === 2) return 2
  if (columns === 3) return 3
  return 4
}

/**
 * Below-fold gallery shell.
 *
 * Reserve space with a matched-count skeleton while JS loads, then let the
 * real cards size naturally. A fixed height + overflow-hidden was clipping
 * "Project overview" on every breakpoint.
 */
export default function LazyProjectPreviewGrid({
  projects,
  columns = 2,
}: ProjectPreviewGridProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [Grid, setGrid] = useState<GridComponent | null>(null)
  const count = previewCount(columns)
  const preview = projects.slice(0, count)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let cancelled = false
    let loaded = false
    const load = () => {
      if (loaded) return
      loaded = true
      void import('@/components/gallery/ProjectPreviewGrid')
        .then((mod) => {
          if (!cancelled) setGrid(() => mod.default)
        })
        .catch((error) => {
          console.error('Failed to load project preview grid', error)
          loaded = false
        })
    }

    // Immediate tap still hydrates without waiting for IO.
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

  const gridClass = cn(
    'grid grid-cols-1 gap-5 md:gap-6',
    columns === 4
      ? 'sm:grid-cols-2 lg:grid-cols-4'
      : columns === 3
        ? 'sm:grid-cols-2 lg:grid-cols-3'
        : 'md:grid-cols-2',
  )

  return (
    <div ref={ref}>
      {Grid ? (
        <Grid projects={preview} columns={columns} />
      ) : (
        <div className={gridClass} aria-hidden>
          {preview.map((project) => (
            <div key={project.id} className="overflow-hidden rounded-2xl bg-neutral-200">
              {/* Mirror ProjectCard: 4/3 media + p-5 copy block */}
              <div className="aspect-[4/3] w-full" />
              <div className="space-y-2 p-5">
                <div className="h-4 w-1/3 rounded bg-neutral-300/80" />
                <div className="h-6 w-2/3 rounded bg-neutral-300/80" />
                <div className="h-3 w-1/2 rounded bg-neutral-300/60" />
                <div className="h-10 w-full rounded bg-neutral-300/60" />
                <div className="h-11 w-40 rounded bg-neutral-300/50" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
