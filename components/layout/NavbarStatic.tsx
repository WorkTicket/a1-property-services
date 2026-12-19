import { siteConfig } from '@/lib/metadata'
import { CTA_COPY, QUOTE_HREF } from '@/lib/cta'
import { allServices, getServicePageHref, getLegacyLandingPageHref } from '@/lib/services'
import LogoMark from '@/components/ui/LogoMark'
import Button from '@/components/ui/Button'

const MOBILE_POPULAR_SERVICE_SLUGS = [
  'retaining-walls',
  'paver-patio',
  'paver-driveway',
  'landscape-installation',
  'lawn-care',
  'ponds-water-features',
  'tree-service',
] as const

const MOBILE_LEARN_LINKS = [
  { label: 'Guides', href: '/learn' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Resources', href: '/resources' },
] as const

function serviceNavName(service: { name: string; navName?: string }) {
  return service.navName ?? service.name
}

/**
 * First-paint header. Works without JS (details/summary mobile menu).
 * Interactive Navbar replaces this after the first pointer/keyboard intent.
 */
export default function NavbarStatic() {
  const popular = MOBILE_POPULAR_SERVICE_SLUGS.flatMap((slug) => {
    const service = allServices.find((entry) => entry.slug === slug)
    return service ? [service] : []
  })

  return (
    <header
      data-navbar-static
      className="fixed inset-x-0 top-0 z-50 overflow-visible border-b border-white/10 bg-brand-dark shadow-[0_8px_30px_-18px_rgba(13,13,13,0.45)] [transform:translateZ(0)]"
    >
      <nav
        className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-4 sm:px-6 lg:grid-cols-[auto_1fr_auto] lg:items-stretch lg:gap-6 lg:px-8 lg:py-0"
        aria-label="Primary"
      >
        <a href="/" className="flex min-w-0 items-center gap-3 lg:col-start-1 lg:row-start-1 lg:py-4">
          <LogoMark size="lg" />
          <span className="flex min-w-0 flex-col justify-center leading-none">
            <span className="truncate text-[0.9375rem] font-bold tracking-[-0.02em] text-white sm:text-[1.0625rem] lg:text-lg">
              A1 Property
            </span>
            <span className="mt-1 truncate text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-brand-gold-light sm:text-[0.6875rem]">
              Services
            </span>
          </span>
        </a>

        <ul className="hidden self-stretch items-stretch justify-end lg:flex">
          {[
            ['/', 'Home'],
            ['/services', 'Services'],
            ['/gallery', 'Gallery'],
            ['/learn', 'Learn'],
            ['/about', 'About'],
            ['/contact', 'Contact'],
          ].map(([href, label]) => (
            <li key={href} className="flex items-center px-3">
              <a
                href={href}
                className="inline-flex min-h-11 items-center text-[0.9375rem] font-semibold text-white/90 transition-colors hover:text-white"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden shrink-0 items-center gap-4 lg:flex lg:self-stretch lg:py-4 xl:gap-5">
          <span className="hidden h-4 w-px bg-white/20 lg:block" aria-hidden />
          <a
            href={`tel:${siteConfig.phone}`}
            data-track-phone="Navbar Desktop"
            className="flex min-h-11 items-center gap-2 whitespace-nowrap text-[0.9375rem] font-semibold text-brand-gold-light transition-colors hover:text-white"
            aria-label={`Call ${siteConfig.phoneDisplay}`}
          >
            <span className="hidden xl:inline" aria-hidden>
              {siteConfig.phoneDisplay}
            </span>
          </a>
          <Button href={QUOTE_HREF} size="sm" className="whitespace-nowrap" trackLabel="Navbar Quote">
            {CTA_COPY.quote}
          </Button>
        </div>

        <div className="flex shrink-0 items-center justify-end gap-1 sm:gap-2 lg:hidden">
          <a
            href={`tel:${siteConfig.phone}`}
            data-track-phone="Navbar Mobile"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md text-white transition-colors hover:bg-white/10"
            aria-label={`Call ${siteConfig.phoneDisplay}`}
          >
            Call
          </a>
          <details className="relative">
            <summary
              className="nav-menu-toggle inline-flex h-12 shrink-0 cursor-pointer list-none items-center justify-center gap-1.5 rounded-md px-2.5 text-white"
              aria-label="Open menu"
            >
              <span className="nav-menu-toggle__icon" aria-hidden>
                <span className="nav-menu-toggle__bar" />
                <span className="nav-menu-toggle__bar" />
                <span className="nav-menu-toggle__bar" />
              </span>
              <span className="nav-menu-toggle__label text-sm font-semibold tracking-wide">Menu</span>
            </summary>
            <div className="fixed inset-x-0 bottom-0 top-[4.5rem] z-40 overflow-y-auto bg-brand-dark px-4 pb-6 pt-3 lg:hidden">
              <ul className="flex flex-col">
                <li>
                  <a href="/" className="flex min-h-12 items-center text-lg font-semibold text-white">
                    Home
                  </a>
                </li>
                <li>
                  <a href="/services" className="flex min-h-12 items-center text-lg font-semibold text-white">
                    Services
                  </a>
                  <ul className="border-l border-white/10 pb-2 pl-4">
                    {popular.map((service) => {
                      const href = getLegacyLandingPageHref(service.slug) ?? getServicePageHref(service.slug)
                      return (
                        <li key={service.slug}>
                          <a href={href} className="flex min-h-11 items-center text-base text-white/90">
                            {serviceNavName(service)}
                          </a>
                        </li>
                      )
                    })}
                  </ul>
                </li>
                <li>
                  <a href="/gallery" className="flex min-h-12 items-center text-lg font-semibold text-white">
                    Gallery
                  </a>
                </li>
                {MOBILE_LEARN_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="flex min-h-12 items-center text-lg font-semibold text-white">
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="/about" className="flex min-h-12 items-center text-lg font-semibold text-white">
                    About
                  </a>
                </li>
                <li>
                  <a href="/contact" className="flex min-h-12 items-center text-lg font-semibold text-white">
                    Contact
                  </a>
                </li>
                <li className="pt-3">
                  <a
                    href={QUOTE_HREF}
                    className="inline-flex min-h-12 items-center font-semibold text-brand-gold-light"
                  >
                    {CTA_COPY.quote}
                  </a>
                </li>
              </ul>
            </div>
          </details>
        </div>
      </nav>
    </header>
  )
}
