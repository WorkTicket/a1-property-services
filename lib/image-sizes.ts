/** Shared `sizes` hints: tuned for max-w-7xl layouts and 2x desktop displays. */
export const IMAGE_SIZES = {
  /** Full-viewport heroes that are width-constrained. */
  hero: '100vw',
  /**
   * Home hero is a 3:2 photo with object-fit: cover. On any screen narrower than
   * that (phones, and most tablets), the bitmap is scaled to the viewport height,
   * so the displayed width is about 1.5× the viewport height. `sizes` has to
   * describe that width or the browser downloads a small file and upscales it.
   */
  homeHero: '(max-aspect-ratio: 3/2) max(100vw, 150vh), 100vw',
  /** Inner-page heroes are ~50svh; keep mobile at 100vw and desktop off the 2560 master. */
  pageHero: '(max-width: 768px) 100vw, (max-width: 1280px) 100vw, 1280px',
  /** Two-column grids inside section-inner (~592px max display width). */
  halfCol: '(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) calc(100vw - 48px), (max-width: 1279px) calc(50vw - 56px), 592px',
  /** Three-column service cards (~400px max display width). */
  thirdCol: '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px',
  /** Homepage before/after row: one column, two at sm, four at lg. */
  homeGallery: '(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) calc(50vw - 36px), (max-width: 1279px) calc(25vw - 30px), 290px',
  /** Homepage hardscape cards: one column, two at sm, four at lg. */
  homeHardscape: '(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) calc(50vw - 36px), (max-width: 1279px) calc(25vw - 30px), 290px',
  /** Gallery cards switch to two columns at sm and three at lg. */
  galleryGrid: '(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) calc(50vw - 36px), (max-width: 1279px) calc(33.33vw - 43px), 384px',
  /** Two-column project previews switch columns at md (768px). */
  galleryPreview: '(max-width: 639px) calc(100vw - 32px), (max-width: 767px) calc(100vw - 48px), (max-width: 1279px) calc(50vw - 48px), 592px',
  /** Project modal image pane (~half of max-w-5xl, 2x → 1440). */
  galleryModal: '(max-width: 1024px) 100vw, 720px',
  /** Case-study slider matches the article column (max-w-3xl, 2x → 1536). */
  galleryFeatured: '(max-width: 768px) 100vw, 768px',
  /** Blog/learn list thumbnails (~11rem on desktop). */
  articleThumb: '(max-width: 768px) 100vw, 280px',
  fullWidth: '100vw',
} as const
