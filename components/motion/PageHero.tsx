import LcpHeroImage from '@/components/ui/LcpHeroImage'
import HeroImagePreload from '@/components/ui/HeroImagePreload'
import HeroCopyDeferred from '@/components/ui/HeroCopyDeferred'
import HeroOverlay from '@/components/ui/HeroOverlay'
import HeroTitle from '@/components/ui/HeroTitle'
import { IMAGE_SIZES } from '@/lib/image-sizes'

/**
 * Cap page-hero srcset at 1280w: sharp enough for desktop page heroes,
 * without pulling 1920w+ LCP candidates on mobile lab runs.
 * Home hero keeps its own 2560w ladder.
 */
const PAGE_HERO_MAX_WIDTH = 1280

const heroSizeClasses = {
  // Use vh (not svh/dvh): dynamic viewport units can resize when browser chrome
  // toggles and shove the whole page — a classic long-page CLS footgun.
  default: 'min-h-[max(50vh,360px)] md:min-h-[max(55vh,420px)]',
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
        // Inline min-height survives until Tailwind arrives (see SitePreloaderHead).
        style={
          size === 'compact'
            ? { minHeight: '22rem' }
            : { minHeight: 'max(50vh, 360px)' }
        }
        className={`relative overflow-hidden flex ${heroLayoutClasses[size]} ${heroSizeClasses[size]} text-white ${usePhoto ? '' : 'bg-hero-gradient'}`}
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
