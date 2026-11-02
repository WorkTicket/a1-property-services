'use client'

import type { ComponentProps, KeyboardEvent as ReactKeyboardEvent, Ref } from 'react'
import Link from 'next/link'
import { ArrowRight, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { CTA_COPY } from '@/lib/cta'
import Button from '@/components/ui/Button'

const MEGA_MENU_ROWS = 6

function NavLink(props: ComponentProps<typeof Link>) {
  return <Link prefetch={false} {...props} />
}

export type MegaMenuLinkItem = {
  label: string
  hint?: string
  href: string
  active?: boolean
  onSelect: () => void
}

export type MegaMenuColumnItem = {
  key: string
  label: string
  desc: string
  icon: LucideIcon
  headingId: string
  links: MegaMenuLinkItem[]
}

function megaLinkClass(active: boolean) {
  return cn(
    'group flex min-h-12 items-center gap-2 rounded-lg px-2 py-1.5 text-left transition-colors focus-visible:bg-white/15',
    active ? 'bg-white/15' : 'hover:bg-white/10',
  )
}

function MegaMenuLink({ link }: { link: MegaMenuLinkItem }) {
  return (
    <NavLink
      href={link.href}
      className={megaLinkClass(Boolean(link.active))}
      aria-current={link.active ? 'page' : undefined}
      onClick={link.onSelect}
    >
      <span className="min-w-0 flex-1">
        <span
          className={cn(
            'block truncate text-[0.9375rem] font-semibold leading-snug',
            link.active ? 'text-brand-gold-light' : 'text-white',
          )}
        >
          {link.label}
        </span>
        {link.hint ? (
          <span className="mt-0.5 block truncate text-[0.8125rem] leading-snug text-white/75">
            {link.hint}
          </span>
        ) : null}
      </span>
      <ArrowRight
        size={16}
        className={cn(
          'shrink-0',
          link.active ? 'text-brand-gold-light' : 'text-white/55 group-hover:text-white',
        )}
        aria-hidden
      />
    </NavLink>
  )
}

export type MegaMenuPanelProps = {
  menuRef: Ref<HTMLDivElement>
  id: string
  ariaLabel: string
  open: boolean
  intro: string
  columns: MegaMenuColumnItem[]
  footerLinks: MegaMenuLinkItem[]
  quoteHref: string
  onQuoteClick: () => void
  onMouseEnter: () => void
  onMouseLeave: () => void
  onKeyDown: (event: ReactKeyboardEvent<HTMLDivElement>) => void
}

export default function MegaMenuPanel({
  menuRef,
  id,
  ariaLabel,
  open,
  intro,
  columns,
  footerLinks,
  quoteHref,
  onQuoteClick,
  onMouseEnter,
  onMouseLeave,
  onKeyDown,
}: MegaMenuPanelProps) {
  return (
    <div
      ref={menuRef}
      id={id}
      role="region"
      aria-label={ariaLabel}
      className={cn(
        'absolute inset-x-0 top-full z-40 hidden lg:block',
        "before:absolute before:inset-x-0 before:-top-3 before:h-3 before:content-['']",
        open ? 'pointer-events-auto z-50' : 'pointer-events-none z-40',
      )}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onKeyDown={onKeyDown}
      aria-hidden={open ? undefined : true}
    >
      <div
        className={cn(
          'border-b border-white/10 bg-brand-dark shadow-[0_24px_48px_-12px_rgba(0,0,0,0.55)]',
          open ? 'visible opacity-100' : 'invisible opacity-0',
        )}
      >
        <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium leading-snug text-white/85">{intro}</p>
          <div className="mt-3 grid min-h-[24.5rem] grid-cols-4 items-stretch">
            {columns.map((column, index) => {
              const ColumnIcon = column.icon
              const slots = Array.from({ length: MEGA_MENU_ROWS }, (_, slot) => column.links[slot] ?? null)

              return (
                <div
                  key={column.key}
                  data-mega-column
                  className={cn('flex min-w-0 flex-col px-3 lg:px-5', index > 0 && 'border-l border-white/15')}
                >
                  <div className="mb-2 flex shrink-0 items-start gap-3 border-b border-white/15 pb-3">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-brand-gold-light">
                      <ColumnIcon size={20} strokeWidth={2} aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <h2
                        id={column.headingId}
                        className="font-display text-lg font-bold leading-tight text-white"
                      >
                        {column.label}
                      </h2>
                      <p className="mt-1 truncate text-sm leading-snug text-white/75">{column.desc}</p>
                    </div>
                  </div>
                  <ul className="flex flex-1 flex-col" aria-labelledby={column.headingId}>
                    {slots.map((link, slot) => (
                      <li key={link?.href ?? `${column.key}-empty-${slot}`}>
                        {link ? <MegaMenuLink link={link} /> : <div className="min-h-12" />}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>

        <div className="border-t border-white/15 bg-black/40">
          <div className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-3 lg:px-8">
            <div data-mega-column className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2 text-[0.9375rem]">
              {footerLinks.map((link, index) => (
                <span key={link.href} className="flex items-center gap-4">
                  {index > 0 ? (
                    <span className="text-white/35" aria-hidden>
                      ·
                    </span>
                  ) : null}
                  <NavLink
                    href={link.href}
                    className={cn(
                      'rounded-md py-1 font-semibold transition-colors hover:text-brand-gold-light',
                      index === 0
                        ? link.active
                          ? 'text-brand-gold-light'
                          : 'text-white'
                        : 'font-medium text-white/80',
                    )}
                    aria-current={link.active ? 'page' : undefined}
                    onClick={link.onSelect}
                  >
                    {link.label}
                  </NavLink>
                </span>
              ))}
            </div>
            <Button
              href={quoteHref}
              size="sm"
              onClick={onQuoteClick}
              trackLabel="Navbar Mega Quote"
            >
              {CTA_COPY.quote}
              <ArrowRight size={16} aria-hidden />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
