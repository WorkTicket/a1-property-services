'use client'

import { useCallback, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import { ArrowUpRight, MapPin, Phone, X } from 'lucide-react'
import BeforeAfterSlider from '@/components/ui/BeforeAfterSlider'
import Button from '@/components/ui/Button'
import ResponsiveImage from '@/components/ui/ResponsiveImage'
import { trackGalleryView } from '@/lib/analytics'
import { galleryCategoryLabels } from '@/lib/gallery-copy'
import { getGalleryProjectById } from '@/lib/images'
import { IMAGE_SIZES } from '@/lib/image-sizes'
import { siteConfig } from '@/lib/metadata'
import { getCaseStudyHref } from '@/lib/project-case-studies'

type ProjectModalProps = {
  projectId: string
  onClose: () => void
}

export default function ProjectModal({ projectId, onClose }: ProjectModalProps) {
  const project = getGalleryProjectById(projectId)
  const hasSlider = Boolean(project?.before)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (project) trackGalleryView(project.title)
  }, [project])

  useEffect(() => {
    previousFocusRef.current = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.body.dataset.mobileOverlay = 'true'

    const main = document.getElementById('main-content')
    const footer = document.querySelector('footer')
    main?.setAttribute('inert', '')
    footer?.setAttribute('inert', '')

    const frame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus()
    })

    function getFocusable() {
      const root = dialogRef.current
      if (!root) return [] as HTMLElement[]
      return Array.from(
        root.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => !el.hasAttribute('disabled') && el.tabIndex !== -1)
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab') return
      const items = getFocusable()
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.cancelAnimationFrame(frame)
      document.body.style.overflow = previousOverflow
      delete document.body.dataset.mobileOverlay
      main?.removeAttribute('inert')
      footer?.removeAttribute('inert')
      window.removeEventListener('keydown', handleKeyDown)
      const previous = previousFocusRef.current
      if (previous && document.contains(previous)) previous.focus()
    }
  }, [onClose])

  const handleBackdropClick = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      if (event.target === event.currentTarget) onClose()
    },
    [onClose],
  )

  if (typeof document === 'undefined' || !project) return null

  const categoryLabel = galleryCategoryLabels[project.category]
  const caseStudyHref = getCaseStudyHref(project.id)

  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex items-stretch justify-center bg-black/70 p-0 sm:items-center sm:p-6"
      onClick={handleBackdropClick}
      role="presentation"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="flex h-[100dvh] w-full max-w-5xl flex-col overflow-hidden bg-white shadow-premium-lg sm:h-auto sm:max-h-[min(42rem,calc(100dvh-3rem))] sm:rounded-2xl lg:min-h-[32rem]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex min-h-0 flex-1 flex-col lg:grid lg:grid-cols-2">
          <div className="relative shrink-0 overflow-hidden bg-neutral-950 lg:h-full lg:min-h-0">
            {hasSlider && project.before ? (
              <BeforeAfterSlider
                className="h-full"
                featured
                hint="Slide to compare"
                before={{ ...project.before, priority: true }}
                after={{ ...project.after, priority: true }}
                aspectClassName="aspect-[4/3] h-[min(46dvh,100svw)] max-h-[58dvh] w-full rounded-none max-sm:aspect-auto sm:h-auto lg:h-full lg:max-h-none lg:aspect-auto"
                sizes={IMAGE_SIZES.galleryModal}
              />
            ) : (
              <div className="relative aspect-[4/3] h-[min(46dvh,100svw)] max-h-[58dvh] w-full max-sm:aspect-auto sm:h-auto lg:absolute lg:inset-0 lg:max-h-none lg:aspect-auto">
                <ResponsiveImage
                  src={project.after.src}
                  alt={project.after.alt}
                  fill
                  sizes={IMAGE_SIZES.galleryModal}
                  priority
                  style={
                    project.after.objectPosition
                      ? { objectPosition: project.after.objectPosition }
                      : undefined
                  }
                />
              </div>
            )}

            <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-24 bg-gradient-to-b from-black/55 to-transparent" />

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="absolute z-30 flex h-12 w-12 min-h-12 min-w-12 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-black/70"
              style={{
                top: 'max(0.75rem, env(safe-area-inset-top, 0px))',
                right: 'max(0.75rem, env(safe-area-inset-right, 0px))',
              }}
              aria-label="Close project"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>

          <div className="flex min-h-0 flex-1 flex-col">
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6 sm:py-5">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span className="rounded-full bg-brand-green-800/10 px-2.5 py-1 text-[11px] font-semibold text-brand-green-800">
                  {categoryLabel}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-brand-muted">
                  <MapPin className="h-3 w-3" aria-hidden />
                  {project.location}
                </span>
              </div>
              <h2
                id="project-modal-title"
                className="mt-2 font-display text-2xl font-bold leading-tight text-brand-dark sm:text-[1.75rem]"
              >
                {project.title}
              </h2>

              <p className="mt-3 text-[15px] leading-relaxed text-brand-body">{project.description}</p>

              {project.scopeOfWork ? (
                <div className="mt-4">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-gold">
                    Scope of Work
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-brand-body">{project.scopeOfWork}</p>
                </div>
              ) : null}

              {project.materials.length > 0 ? (
                <div className="mt-4">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-gold">
                    Materials Used
                  </h3>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {project.materials.map((material) => (
                      <li
                        key={material}
                        className="rounded-md bg-neutral-100 px-2.5 py-1.5 text-xs font-medium text-brand-body"
                      >
                        {material}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {caseStudyHref ? (
                <p className="mt-5">
                  <Link
                    href={caseStudyHref}
                    onClick={onClose}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-brand-green-800/10 px-3.5 py-2.5 text-sm font-semibold text-brand-green-800 transition-colors hover:bg-brand-green-800/15 hover:text-brand-gold"
                  >
                    Project overview
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </Link>
                </p>
              ) : null}
            </div>

            <div
              className="grid shrink-0 grid-cols-2 gap-2.5 border-t border-black/5 bg-white px-4 py-3 sm:px-6"
              style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom, 0px))' }}
            >
              <Button
                href="/contact"
                className="min-h-12 px-4 py-3 text-sm shadow-none hover:translate-y-0 hover:shadow-none"
                trackLabel="Project Modal Quote"
                onClick={onClose}
              >
                Get a Quote
              </Button>
              <Button
                href={`tel:${siteConfig.phone}`}
                variant="outline"
                className="min-h-12 px-4 py-3 text-sm"
                trackLabel="Project Modal"
              >
                <Phone className="h-4 w-4" aria-hidden />
                Call Now
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
