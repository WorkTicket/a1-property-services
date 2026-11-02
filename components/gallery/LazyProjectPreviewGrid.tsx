'use client'

import { useEffect, useState, type ComponentType } from 'react'
import type { GalleryProject } from '@/lib/images'

type LazyProjectPreviewGridProps = {
  projects: GalleryProject[]
  columns?: 2 | 3 | 4
}

export default function LazyProjectPreviewGrid({
  projects,
  columns = 2,
}: LazyProjectPreviewGridProps) {
  const [Grid, setGrid] = useState<ComponentType<LazyProjectPreviewGridProps> | null>(null)

  useEffect(() => {
    let cancelled = false

    void import('@/components/gallery/ProjectPreviewGrid')
      .then((mod) => {
        if (!cancelled) setGrid(() => mod.default)
      })
      .catch((error) => {
        console.error('Failed to load project preview grid', error)
      })

    return () => {
      cancelled = true
    }
  }, [])

  if (Grid) {
    return <Grid projects={projects} columns={columns} />
  }

  return (
    <div
      className={
        columns === 4
          ? 'grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4'
          : columns === 3
            ? 'grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'
            : 'grid grid-cols-1 gap-5 md:grid-cols-2'
      }
      aria-hidden
    >
      {projects.map((project) => (
        <div
          key={project.id}
          className={columns === 4 ? 'aspect-[3/2] rounded-2xl bg-black/[0.04]' : 'aspect-[4/3] rounded-2xl bg-black/[0.04]'}
        />
      ))}
    </div>
  )
}
