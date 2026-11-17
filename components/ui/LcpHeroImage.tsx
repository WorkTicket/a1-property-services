import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { IMAGE_SIZES } from '@/lib/image-sizes'
import { buildSrcset, getBlurPlaceholder, getImageDimensions, getVariantUrl } from '@/lib/responsive-image'

type LcpHeroImageProps = {
  src: string
  mobileSrc?: string
  alt: string
  sizes?: string
  maxWidth?: number
  /** Cap for mobileSrc ladder. Keep ≤768 so LH mobile does not pull 960w. */
  mobileMaxWidth?: number
  className?: string
  objectPosition?: string
}

/** LCP hero: AVIF-first picture; preload in HeroImagePreload must use the same format. */
export default function LcpHeroImage({
  src,
  mobileSrc,
  alt,
  sizes = IMAGE_SIZES.hero,
  maxWidth,
  mobileMaxWidth = 768,
  className,
  objectPosition,
}: LcpHeroImageProps) {
  const dimensions = getImageDimensions(src)
  const avifSrcset = buildSrcset(src, 'avif', maxWidth)
  const webpSrcset = buildSrcset(src, 'webp', maxWidth)
  const mobileAvifSrcset = mobileSrc ? buildSrcset(mobileSrc, 'avif', mobileMaxWidth) : null
  const mobileWebpSrcset = mobileSrc ? buildSrcset(mobileSrc, 'webp', mobileMaxWidth) : null
  const blurPlaceholder = getBlurPlaceholder(src)
  const position = objectPosition || 'var(--hero-object-position, center)'
  const imgStyle: CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'var(--hero-object-fit, cover)' as CSSProperties['objectFit'],
    objectPosition: position,
  }
  const pictureStyle: CSSProperties | undefined = blurPlaceholder
    ? {
        backgroundImage: `url("${blurPlaceholder}")`,
        backgroundSize: 'cover',
        backgroundPosition: position,
      }
    : undefined

  return (
    <picture
      className={cn('absolute inset-0 block h-full w-full bg-neutral-900', className)}
      style={pictureStyle}
    >
      {mobileAvifSrcset ? <source media="(max-width: 767px)" srcSet={mobileAvifSrcset} sizes="100vw" type="image/avif" /> : null}
      {mobileWebpSrcset ? <source media="(max-width: 767px)" srcSet={mobileWebpSrcset} sizes="100vw" type="image/webp" /> : null}
      <source srcSet={avifSrcset} sizes={sizes} type="image/avif" />
      <source srcSet={webpSrcset} sizes={sizes} type="image/webp" />
      <img
        src={getVariantUrl(mobileSrc ?? src, 'avif', Math.min(768, mobileSrc ? mobileMaxWidth : (maxWidth ?? 768)))}
        srcSet={mobileAvifSrcset ?? avifSrcset}
        sizes={mobileSrc ? '100vw' : sizes}
        alt={alt}
        width={dimensions?.width ?? 1920}
        height={dimensions?.height ?? 1440}
        loading="eager"
        decoding="async"
        fetchPriority="high"
        data-hero-lcp=""
        className="absolute inset-0 h-full w-full object-cover"
        style={imgStyle}
      />
    </picture>
  )
}
