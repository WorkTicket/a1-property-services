'use client'

import { useCallback, useState } from 'react'
import ProjectCard from '@/components/gallery/ProjectCard'
import dynamic from 'next/dynamic'
import { IMAGE_SIZES } from '@/lib/image-sizes'
import type { GalleryProject } from '@/lib/images'
import { cn } from '@/lib/utils'

const ProjectModal = dynamic(() => import('@/components/gallery/ProjectModal'))

type ProjectPreviewGridProps = {
  projects: GalleryProject[]
  columns?: 2 | 3 | 4
}

export default function ProjectPreviewGrid({ projects, columns = 2 }: ProjectPreviewGridProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const handleSelect = useCallback((id: string) => {
    setSelectedId(id)
  }, [])

  return (
    <>
      <div
        className={cn(
          'grid grid-cols-1 gap-5 md:gap-6',
          columns === 4
            ? 'sm:grid-cols-2 lg:grid-cols-4'
            : columns === 3
              ? 'sm:grid-cols-2 lg:grid-cols-3'
              : 'md:grid-cols-2',
        )}
      >
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onSelect={handleSelect}
            compact={columns === 4}
            sizes={
              columns === 4
                ? IMAGE_SIZES.homeGallery
                : columns === 3
                  ? IMAGE_SIZES.galleryGrid
                  : IMAGE_SIZES.galleryPreview
            }
          />
        ))}
      </div>
      {selectedId ? <ProjectModal projectId={selectedId} onClose={() => setSelectedId(null)} /> : null}
    </>
  )
}
