'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import ProjectCard from '@/components/gallery/ProjectCard'
import dynamic from 'next/dynamic'
import type { GalleryProject } from '@/lib/images'

const ProjectModal = dynamic(() => import('@/components/gallery/ProjectModal'))

/** Defer card bitmaps until after hero LCP; then reveal a first row. */
const INITIAL_VISIBLE = 3

type GalleryGridProps = {
  projects: GalleryProject[]
}

export default function GalleryGrid({ projects }: GalleryGridProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [ready, setReady] = useState(false)
  const [visibleCount, setVisibleCount] = useState(0)
  const sentinelRef = useRef<HTMLDivElement>(null)

  const handleSelect = useCallback((id: string) => {
    setSelectedId(id)
  }, [])

  // Wait for first paint / idle so gallery-hero can claim LCP without card contention.
  useEffect(() => {
    let cancelled = false
    const start = () => {
      if (cancelled) return
      setReady(true)
      setVisibleCount(Math.min(INITIAL_VISIBLE, projects.length))
    }
    const ric = (window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback
    if (typeof ric === 'function') {
      const id = ric(start, { timeout: 1200 })
      return () => {
        cancelled = true
        ;(window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback?.(id)
      }
    }
    const t = window.setTimeout(start, 400)
    return () => {
      cancelled = true
      window.clearTimeout(t)
    }
  }, [projects.length])

  useEffect(() => {
    if (!ready || visibleCount >= projects.length) return
    const el = sentinelRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisibleCount(projects.length)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setVisibleCount(projects.length)
        observer.disconnect()
      },
      { rootMargin: '300px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [projects.length, ready, visibleCount])

  const visible = ready ? projects.slice(0, visibleCount) : []

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 md:gap-8">
        {!ready
          ? projects.slice(0, INITIAL_VISIBLE).map((project) => (
              <div key={project.id} className="card overflow-hidden" aria-hidden>
                <div className="aspect-[4/3] bg-neutral-200" />
                <div className="min-h-[9.5rem] p-5" />
              </div>
            ))
          : visible.map((project) => (
              <ProjectCard key={project.id} project={project} onSelect={handleSelect} />
            ))}
      </div>
      {ready && visibleCount < projects.length ? (
        <div ref={sentinelRef} className="h-8 w-full" aria-hidden />
      ) : null}
      {selectedId ? <ProjectModal projectId={selectedId} onClose={() => setSelectedId(null)} /> : null}
    </>
  )
}
