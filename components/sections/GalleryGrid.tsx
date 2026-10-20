'use client'

import { useCallback, useState } from 'react'
import ProjectCard from '@/components/gallery/ProjectCard'
import dynamic from 'next/dynamic'
import type { GalleryProject } from '@/lib/images'

const ProjectModal = dynamic(() => import('@/components/gallery/ProjectModal'))

type GalleryGridProps = {
  projects: GalleryProject[]
}

export default function GalleryGrid({ projects }: GalleryGridProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const handleSelect = useCallback((id: string) => {
    setSelectedId(id)
  }, [])

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 md:gap-8">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onSelect={handleSelect}
          />
        ))}
      </div>
      {selectedId ? <ProjectModal projectId={selectedId} onClose={() => setSelectedId(null)} /> : null}
    </>
  )
}
