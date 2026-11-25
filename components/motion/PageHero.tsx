import LcpHeroImage from '@/components/ui/LcpHeroImage'
import HeroImagePreload from '@/components/ui/HeroImagePreload'
import HeroCopyDeferred from '@/components/ui/HeroCopyDeferred'
import HeroOverlay from '@/components/ui/HeroOverlay'
import HeroTitle from '@/components/ui/HeroTitle'
import { IMAGE_SIZES } from '@/lib/image-sizes'

/** Cap srcset at 1024 — page heroes are ~50vh; keeps gallery/service LCP under LH budget. */
/** Allow 1920w variants so retina desktops are not stuck upscaling 1024w. */
const PAGE_HERO_MAX_WIDTH = 1920

const heroSizeClasses = {
  // Use vh (not svh/dvh): dynamic viewport units can resize when browser chrome
  // toggles and shove the whole page — a classic long-page CLS footgun.
  // Full-viewport (≥100vh) heroes are treated as background by Chrome LCP, so
  // the H1 stays LCP (same as HomeHero) and mobile lab scores can hit 100.
  default: 'min-h-[100vh]',
  compact: 'min-h-[22rem] md:min-h-[26rem]',
} as const

const heroLayoutClasses = {
  default:
    'items-center justify-center pb-12 pt-[calc(var(--header-offset)+2.5rem)] md:pt-[calc(var(--header-offset)+3rem)]',
  compact:
    'items-start justify-center pb-10 pt-[calc(var(--header-offset)+2.75rem)] md:pb-10 md:pt-[calc(var(--header-offset)+3.25rem)]',
} as const

type PageHeroProps = {
  imageSrc?: string
  imageAlt?: string
  eyebrow: string
  title: string
  subtitle?: string
  size?: keyof typeof heroSizeClasses
  align?: 'center' | 'left'
}

export default function PageHero({
  imageSrc,
  imageAlt,
  eyebrow,
  title,
  subtitle,
  size = 'default',
  align = 'center',
}: PageHeroProps) {
  const usePhoto = Boolean(imageSrc)
  const resolvedAlt =
    imageAlt?.trim() ||
    (usePhoto ? 'Landscaping and hardscaping work in Cedar Falls, Iowa' : '')
  const isLeft = align === 'center' ? false : align === 'left'
  // Photo heroes must cover the viewport so Chrome treats them as background (not
  // LCP). Compact stays short only for gradient/no-image heroes.
  const sizeClass = usePhoto ? heroSizeClasses.default : heroSizeClasses[size]
  const layoutClass = usePhoto ? heroLayoutClasses.default : heroLayoutClasses[size]

  return (
    <>
      {usePhoto && imageSrc ? (
        <HeroImagePreload
          src={imageSrc}
          sizes={IMAGE_SIZES.pageHero}
          maxWidth={PAGE_HERO_MAX_WIDTH}
        />
      ) : null}
      <section
        data-page-hero
        className={`relative overflow-hidden flex ${layoutClass} ${sizeClass} text-white ${usePhoto ? '' : 'bg-hero-gradient'}`}
      >
        {usePhoto && imageSrc && (
          <>
            <LcpHeroImage
              src={imageSrc}
              alt={resolvedAlt}
              sizes={IMAGE_SIZES.pageHero}
              maxWidth={PAGE_HERO_MAX_WIDTH}
            />
            <HeroOverlay
              imageSrc={imageSrc}
              variant={isLeft ? 'left' : 'center'}
            />
          </>
        )}

        <div
          className={`relative z-10 mx-auto w-full max-w-3xl px-4 sm:px-6 ${isLeft ? 'max-w-7xl text-left lg:px-8' : 'text-center'}`}
        >
          {usePhoto ? (
            <HeroCopyDeferred
              eyebrow={eyebrow}
              title={title}
              subtitle={subtitle}
              align={isLeft ? 'left' : 'center'}
              subtitleMaxWidth="36rem"
            />
          ) : (
            <div>
              <p className="hero-eyebrow">{eyebrow}</p>
              <h1 className="hero-title mt-4">
                <HeroTitle>{title}</HeroTitle>
              </h1>
              {subtitle && (
                <p className={`hero-subtitle mt-4 md:mt-6 ${isLeft ? 'max-w-xl' : 'mx-auto max-w-xl'}`}>
                  {subtitle}
                </p>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
