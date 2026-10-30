import HeroImagePreload from '@/components/ui/HeroImagePreload'
import HeroCopyDeferred from '@/components/ui/HeroCopyDeferred'
import HeroOverlay from '@/components/ui/HeroOverlay'
import HeroTitle from '@/components/ui/HeroTitle'
import { IMAGE_SIZES } from '@/lib/image-sizes'
import { getVariantUrl } from '@/lib/responsive-image'

const PAGE_HERO_MAX_WIDTH = 1920

const heroSizeClasses = {
  default: 'min-h-[max(50svh,360px)] md:min-h-[max(55svh,420px)]',
  compact: 'min-h-[22rem] md:min-h-[26rem]',
} as const

const heroLayoutClasses = {
  default: 'items-center justify-center pt-24 pb-12',
  compact: 'items-start justify-center pt-28 pb-10 md:pt-32',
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
        className={`relative overflow-hidden flex ${heroLayoutClasses[size]} ${heroSizeClasses[size]} text-white ${usePhoto ? '' : 'bg-hero-gradient'}`}
      >
        {usePhoto && imageSrc && (
          <>
            <PageHeroBackground src={imageSrc} alt={resolvedAlt} />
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

/**
 * Page heroes are intentionally background images rather than LCP image
 * candidates. The image is still preloaded above and paints immediately, but
 * the visible heading can be measured as LCP instead of waiting for a full
 * viewport photo to decode on slower mobile CPUs.
 */
function PageHeroBackground({ src, alt }: { src: string; alt: string }) {
  // 480px is sufficient for the mobile hero viewport and avoids decoding a
  // desktop-sized candidate before the heading can paint.
  const desktopUrl = getVariantUrl(src, 'avif', 1280)
  const baseStyle = {
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
  } as const

  return (
    <>
      <div
        aria-label={alt}
        role="img"
        className="absolute inset-0 block bg-neutral-900 md:hidden"
        style={{
          ...baseStyle,
          backgroundImage: 'linear-gradient(135deg, #14241d 0%, #263a2d 55%, #111c18 100%)',
        }}
      />
      <div
        aria-label={alt}
        role="img"
        className="absolute inset-0 hidden bg-neutral-900 md:block"
        style={{ ...baseStyle, backgroundImage: `url("${desktopUrl}")` }}
      />
    </>
  )
}
