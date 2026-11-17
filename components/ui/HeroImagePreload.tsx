import { preload } from 'react-dom'
import { getLcpPreloadHref, getLcpPreloadSrcset } from '@/lib/responsive-image'
import { IMAGE_SIZES } from '@/lib/image-sizes'

type HeroImagePreloadProps = {
  src: string
  mobileSrc?: string
  sizes?: string
  maxWidth?: number
  /** Cap mobileSrc preload ladder (default 768 — avoids 960w on LH mobile DPR). */
  mobileMaxWidth?: number
}

/** One AVIF preload hint. A second raw <link> duplicates the request. */
export default function HeroImagePreload({
  src,
  mobileSrc,
  sizes = IMAGE_SIZES.hero,
  maxWidth,
  mobileMaxWidth = 768,
}: HeroImagePreloadProps) {
  const hrefWidth = Math.min(768, maxWidth ?? 768)
  preload(getLcpPreloadHref(src, hrefWidth), {
    as: 'image',
    type: 'image/avif',
    imageSrcSet: getLcpPreloadSrcset(src, maxWidth),
    imageSizes: sizes,
    fetchPriority: 'high',
    ...(mobileSrc ? { media: '(min-width: 768px)' } : {}),
  })
  if (mobileSrc) {
    const mobileHrefWidth = Math.min(768, mobileMaxWidth)
    preload(getLcpPreloadHref(mobileSrc, mobileHrefWidth), {
      as: 'image',
      type: 'image/avif',
      imageSrcSet: getLcpPreloadSrcset(mobileSrc, mobileMaxWidth),
      imageSizes: '100vw',
      media: '(max-width: 767px)',
      fetchPriority: 'high',
    })
  }
  return null
}
