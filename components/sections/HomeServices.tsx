import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { getServicePageHref, hardscapeServices, services } from '@/lib/services'
import Button from '@/components/ui/Button'
import FadeIn from '@/components/motion/FadeIn'
import { StaggerContainer, StaggerItem } from '@/components/motion/Stagger'
import NearViewportReveal from '@/components/ui/NearViewportReveal'

const catalog = [...services, ...hardscapeServices]

/** Nine cards so every breakpoint stays a clean 3×3. Titles are forced to two lines. */
/** Intrinsic sizes match 128px-wide service-icon assets (LH mobile display ≤88–120 CSS px). */
const featured = [
  {
    slug: 'landscape-installation',
    image: '/service-icons/landscape-installation.webp',
    width: 128,
    height: 107,
    titleLines: ['Landscape', 'Installation'] as const,
  },
  {
    slug: 'lawn-care',
    image: '/service-icons/lawn-care.webp',
    width: 128,
    height: 122,
    titleLines: ['Lawn Care', '& Mowing'] as const,
  },
  {
    slug: 'landscape-maintenance',
    image: '/service-icons/landscape-maintenance.webp',
    width: 128,
    height: 98,
    titleLines: ['Landscape', 'Maintenance'] as const,
  },
  {
    slug: 'retaining-walls',
    image: '/service-icons/retaining-walls.webp',
    width: 128,
    height: 85,
    titleLines: ['Retaining', 'Walls'] as const,
  },
  {
    slug: 'paver-patio',
    image: '/service-icons/paver-patio.webp',
    width: 128,
    height: 87,
    titleLines: ['Paver', 'Patios'] as const,
  },
  {
    slug: 'paver-driveway',
    image: '/service-icons/paver-driveway.webp',
    width: 128,
    height: 85,
    titleLines: ['Paver', 'Driveways'] as const,
  },
  {
    slug: 'ponds-water-features',
    image: '/service-icons/water-features.webp',
    width: 128,
    height: 96,
    titleLines: ['Water', 'Features'] as const,
  },
  {
    slug: 'tree-service',
    image: '/service-icons/tree-service.webp',
    width: 128,
    height: 119,
    titleLines: ['Tree', 'Service'] as const,
  },
  {
    slug: 'preservation-restoration',
    image: '/service-icons/preservation-restoration.webp',
    width: 128,
    height: 79,
    titleLines: ['Preservation', '& Restoration'] as const,
  },
] as const

const homeServices = featured.map((item) => {
  const service = catalog.find((entry) => entry.slug === item.slug)
  if (!service) {
    throw new Error(`Missing homepage service: ${item.slug}`)
  }
  return { ...item, name: service.name, shortDesc: service.shortDesc }
})

export default function HomeServices() {
  return (
    <section id="services" className="section bg-brand-stone">
      <div className="section-inner">
        <FadeIn className="text-center">
          <p className="section-eyebrow">What We Do</p>
          <h2 className="section-heading mt-4">Our Services</h2>
          <p className="stack-lead mx-auto max-w-2xl text-lg leading-relaxed text-brand-body">
            Weekly mowing, retaining walls, patios, driveways, and a full yard redo. We handle it for Cedar Falls, Waterloo, and Black Hawk County homeowners.
          </p>
        </FadeIn>

        <StaggerContainer
          as="ul"
          className="stack-content grid grid-cols-3 gap-3 sm:gap-4 lg:gap-5"
        >
          {homeServices.map((service) => (
            <StaggerItem as="li" key={service.slug} className="min-w-0">
              <Link
                href={getServicePageHref(service.slug)}
                prefetch={false}
                className="card group flex h-full flex-col items-center px-2.5 py-4 text-center ring-1 ring-black/[0.04] sm:px-4 sm:py-5 lg:px-5 lg:py-6"
              >
                <span className="flex h-14 w-full items-center justify-center sm:h-16 lg:h-20">
                  <NearViewportReveal
                    rootMargin="80px"
                    fallback={<span className="block h-12 w-12 rounded-lg bg-black/[0.04]" aria-hidden />}
                  >
                    <img
                      src={service.image}
                      alt=""
                      width={service.width}
                      height={service.height}
                      loading="lazy"
                      decoding="async"
                      className="max-h-full w-auto max-w-[5.5rem] object-contain drop-shadow-[0_8px_12px_rgba(13,13,13,0.12)] transition-transform duration-500 ease-premium group-hover:scale-[1.05] sm:max-w-[6.5rem] lg:max-w-[7.5rem]"
                    />
                  </NearViewportReveal>
                </span>
                <h3 className="mt-3 flex h-[2.6em] w-full flex-col justify-center font-display text-[clamp(0.7rem,2.15vw,1rem)] font-bold leading-[1.3] tracking-tight text-brand-dark transition-colors group-hover:text-brand-green-800 sm:h-[2.7em]">
                  <span className="block whitespace-nowrap">{service.titleLines[0]}</span>
                  <span className="block whitespace-nowrap">{service.titleLines[1]}</span>
                </h3>
                <p className="mt-1.5 hidden h-[2.75rem] text-sm leading-relaxed text-brand-muted sm:mt-2 sm:line-clamp-2 sm:block">
                  {service.shortDesc}
                </p>
                <span className="link-cta-sm mt-auto hidden pt-4 sm:inline-flex">
                  {service.titleLines.join(' ')} details{' '}
                  <ChevronRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn className="stack-cta text-center sm:mt-10" delay={0.15}>
          <Button href="/services">
            View All Services &rarr;
          </Button>
          <p className="mt-3 text-sm text-brand-muted">
            Lawn care, hardscaping, drainage, and the rest, all in one list.
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
