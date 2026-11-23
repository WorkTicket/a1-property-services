import Link from 'next/link'
import { getServicePageHref, hardscapeServices, services } from '@/lib/services'
import Button from '@/components/ui/Button'
import FadeIn from '@/components/motion/FadeIn'
import { StaggerContainer, StaggerItem } from '@/components/motion/Stagger'

const catalog = [...services, ...hardscapeServices]

/** Cutout assets (~192px) matched to mobile display width for Lighthouse. */
const featured = [
  {
    slug: 'landscape-installation',
    image: '/service-icons/landscape-installation.webp',
    width: 192,
    height: 161,
    titleLines: ['Landscape', 'Installation'] as const,
  },
  {
    slug: 'lawn-care',
    image: '/service-icons/lawn-care.webp',
    width: 192,
    height: 183,
    titleLines: ['Lawn Care', '& Mowing'] as const,
  },
  {
    slug: 'landscape-maintenance',
    image: '/service-icons/landscape-maintenance.webp',
    width: 192,
    height: 147,
    titleLines: ['Landscape', 'Maintenance'] as const,
  },
  {
    slug: 'retaining-walls',
    image: '/service-icons/retaining-walls.webp',
    width: 192,
    height: 128,
    titleLines: ['Retaining', 'Walls'] as const,
  },
  {
    slug: 'paver-patio',
    image: '/service-icons/paver-patio.webp',
    width: 192,
    height: 131,
    titleLines: ['Paver', 'Patios'] as const,
  },
  {
    slug: 'paver-driveway',
    image: '/service-icons/paver-driveway.webp',
    width: 192,
    height: 128,
    titleLines: ['Paver', 'Driveways'] as const,
  },
  {
    slug: 'ponds-water-features',
    image: '/service-icons/water-features.webp',
    width: 192,
    height: 144,
    titleLines: ['Water', 'Features'] as const,
  },
  {
    slug: 'tree-service',
    image: '/service-icons/tree-service.webp',
    width: 192,
    height: 178,
    titleLines: ['Tree', 'Service'] as const,
  },
  {
    slug: 'preservation-restoration',
    image: '/service-icons/preservation-restoration.webp',
    width: 192,
    height: 118,
    titleLines: ['Preservation', '& Restoration'] as const,
  },
] as const

const homeServices = featured.map((item) => {
  const service = catalog.find((entry) => entry.slug === item.slug)
  if (!service) {
    throw new Error(`Missing homepage service: ${item.slug}`)
  }
  return { ...item, name: service.name }
})

export default function HomeServices() {
  return (
    <section id="services" className="home-services section">
      <div className="section-inner">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="section-eyebrow">What We Do</p>
          <h2 className="section-heading mt-4">Our Services</h2>
          <p className="stack-lead text-lg leading-relaxed text-brand-body">
            From weekly mowing to retaining walls and paver installs — built for Cedar Falls,
            Waterloo, and Black Hawk County.
          </p>
        </FadeIn>

        <StaggerContainer as="ul" className="home-services-stage stack-content">
          {homeServices.map((service) => (
            <StaggerItem as="li" key={service.slug} className="home-services-tile min-w-0">
              <Link
                href={getServicePageHref(service.slug)}
                className="home-services-link group"
                aria-label={service.name}
              >
                <span className="home-services-cutout" aria-hidden>
                  <span className="home-services-glow" />
                  <span className="home-services-ground" />
                  <img
                    src={service.image}
                    alt=""
                    width={service.width}
                    height={service.height}
                    sizes="(max-width: 639px) 30vw, 192px"
                    loading="lazy"
                    decoding="async"
                    className="home-services-img"
                  />
                </span>
                <h3 className="home-services-title">
                  <span className="block">{service.titleLines[0]}</span>
                  <span className="block">{service.titleLines[1]}</span>
                </h3>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn className="stack-cta text-center" delay={0.12}>
          <Button href="/services">View All Services &rarr;</Button>
        </FadeIn>
      </div>
    </section>
  )
}
