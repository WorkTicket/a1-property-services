'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { MessageSquare, Phone } from 'lucide-react'
import { siteConfig } from '@/lib/metadata'
import { CTA_COPY, quoteHrefForPath, isHashHref } from '@/lib/cta'
import { cn } from '@/lib/utils'

type StickyCtaBarProps = {
  embedded?: boolean
  onNavigate?: () => void
}

export default function StickyCtaBar({ embedded = false, onNavigate }: StickyCtaBarProps) {
  const pathname = usePathname()
  const [visiblePath, setVisiblePath] = useState<string | null>(null)
  const visible = embedded || visiblePath === pathname

  useEffect(() => {
    if (embedded) return
    let frame = 0
    const update = () => {
      // Re-read after streamed hydration/navigation; the hero may arrive after this bar.
      const hero = document.querySelector<HTMLElement>('#main-content [data-page-hero]')
      const show = window.scrollY > 64 && (!hero || hero.getBoundingClientRect().bottom <= 0)
      setVisiblePath(show ? pathname : null)
      document.documentElement.toggleAttribute('data-sticky-cta-visible', show)
    }
    const schedule = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        update()
      })
    }
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    window.addEventListener('pageshow', schedule)
    schedule()
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('pageshow', schedule)
      document.documentElement.removeAttribute('data-sticky-cta-visible')
    }
  }, [embedded, pathname])
  const quoteHref = quoteHrefForPath(pathname)
  const quoteClassName = 'sticky-cta-bar__quote'
  const quoteLabel = embedded ? 'Navbar Mobile Quote' : 'Sticky Quote'
  const quoteLink = (
    <>
      <MessageSquare className="h-4 w-4 shrink-0" aria-hidden />
      <span>{CTA_COPY.quote}</span>
    </>
  )

  return (
    <div
      className={cn('sticky-cta-bar', embedded ? 'sticky-cta-bar--embedded' : 'sticky-cta-bar--fixed', !embedded && visible && 'is-visible')}
      inert={!visible}
      aria-hidden={!visible}
    >
      <a
        href={`tel:${siteConfig.phone}`}
        data-track-phone={embedded ? 'Navbar Mobile Menu' : 'Sticky CTA'}
        className="sticky-cta-bar__call"
        onClick={onNavigate}
      >
        <Phone className="h-4 w-4 shrink-0" aria-hidden />
        <span>{CTA_COPY.callNow}</span>
      </a>
      {isHashHref(quoteHref) ? (
        <a
          href={quoteHref}
          data-track-cta={quoteLabel}
          className={quoteClassName}
          onClick={onNavigate}
        >
          {quoteLink}
        </a>
      ) : (
        <Link
          href={quoteHref}
          prefetch={false}
          data-track-cta={quoteLabel}
          className={quoteClassName}
          onClick={onNavigate}
        >
          {quoteLink}
        </Link>
      )}
    </div>
  )
}
