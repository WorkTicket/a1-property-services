import sharp from 'sharp'
import { readdirSync, statSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs'
import path from 'path'
import { createHash } from 'node:crypto'

const ROOT = path.resolve('public/images')
const OUTPUT_DIR = path.join(ROOT, 'generated')
const MANIFEST_PATH = path.join(ROOT, 'image-manifest.json')

const BREAKPOINTS = [480, 640, 768, 1024, 1280, 1536, 1920, 2560]
const BLUR_SIZE = 20

const FORMAT_CONFIG = {
  avif: { quality: 62, effort: 5, lossless: false },
  webp: { quality: 85, effort: 6 },
  jpeg: { quality: 85, mozjpeg: true },
}

const HERO_FORMAT_CONFIG = {
  avif: { quality: 45, effort: 4, lossless: false },
  webp: { quality: 76, effort: 5 },
  jpeg: { quality: 88, mozjpeg: true },
}

const HERO_MOBILE_WEBP_CONFIG = { quality: 76, effort: 6 }

// Preserve fine foliage, masonry and water detail on homepage photos without
// raising the payload of every image on the site. Effort affects build time only.
const HOME_PHOTO_NAMES = new Set([
  'hero-background-image', 'hero-background-image-mobile',
  'wall-after-4', 'patio-after-2', 'driveway-after-2', 'water-pond-after',
  'wall-before-2', 'wall-after-2', 'wall-before-3', 'wall-after-3',
  'patio-before-4', 'patio-after-4', 'driveway-before-2',
])
const HOME_PHOTO_FORMAT_CONFIG = {
  avif: { quality: 58, effort: 6, lossless: false },
  webp: { quality: 84, effort: 6 },
  jpeg: { quality: 88, mozjpeg: true },
}

// Logo/banner graphics with hard edges and text — keep near-lossless.
const GRAPHIC_NAMES = new Set(['about-crew'])
const GRAPHIC_FORMAT_CONFIG = {
  avif: { quality: 90, effort: 7, lossless: false },
  webp: { lossless: true, effort: 6 },
  jpeg: { quality: 95, mozjpeg: true },
}

const GALLERY_FORMAT_CONFIG = {
  avif: { quality: 50, effort: 4, lossless: false },
  webp: { quality: 78, effort: 5 },
  jpeg: { quality: 85, mozjpeg: true },
}

const HERO_MAX_WIDTH = 2560
const GALLERY_MAX_WIDTH = 2560
const MOBILE_HERO_NAME = 'hero-background-image-mobile'

const HERO_NAMES = new Set([
  'hero-background-image', 'contact-page-hero', 'paver-patio-hero',
  'about-hero', 'services-hero', 'gallery-hero', 'contact-hero-truck',
  'service-outdoor-living',
  // Knowledge center heroes
  'resources-hero', 'faqs-hero', 'blog-hero', 'learn-hero',
  // City / location page heroes
  'city-hero-cedar-falls', 'city-hero-waterloo', 'city-hero-hudson',
  'city-hero-evansdale', 'city-hero-waverly', 'city-hero-denver',
  'city-hero-jesup', 'city-hero-parkersburg', 'city-hero-la-porte-city',
  'city-hero-dike', 'city-hero-elk-run-heights', 'city-hero-dunkerton',
])

function isGalleryImage(name) {
  return (
    /^(wall-|patio-|water-feature-image-)/.test(name) ||
    name.includes('before') ||
    name.includes('after')
  )
}

function getFormatConfig(isHero, isGallery, format) {
  if (isHero) return HERO_FORMAT_CONFIG[format]
  if (isGallery) return GALLERY_FORMAT_CONFIG[format]
  return FORMAT_CONFIG[format]
}

function getBreakpoints(width, isHero, isGallery, isMobileHero = false) {
  const capped = BREAKPOINTS.filter((bp) => bp <= width)
  const withOriginal = [...capped, width].filter((v, i, a) => a.indexOf(v) === i)
  if (isMobileHero) return withOriginal

  if (isHero) {
    const heroBreakpoints = BREAKPOINTS.filter((bp) => bp <= HERO_MAX_WIDTH)
    return [...new Set([...withOriginal, ...heroBreakpoints])].sort((a, b) => a - b)
  }

  if (isGallery) {
    const galleryBreakpoints = BREAKPOINTS.filter((bp) => bp <= GALLERY_MAX_WIDTH)
    return [...new Set([...withOriginal, ...galleryBreakpoints])].sort((a, b) => a - b)
  }

  return withOriginal
}

async function generateBlurPlaceholder(input, meta) {
  const tiny = await input
    .clone()
    .resize(BLUR_SIZE, null, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 20, effort: 0 })
    .toBuffer()
  return `data:image/webp;base64,${tiny.toString('base64')}`
}

async function processImage(filePath) {
  const parsed = path.parse(filePath)
  const name = parsed.name
  const isMobileHero = name === MOBILE_HERO_NAME
  const isHero = HERO_NAMES.has(name) || isMobileHero
  const isGallery = isGalleryImage(name)
  const sourceBuf = readFileSync(filePath)
  const input = sharp(sourceBuf).rotate()
  const meta = await input.metadata()
  const originalWidth = meta.width
  const originalHeight = meta.height
  const aspectRatio = originalWidth / originalHeight
  const breakpoints = getBreakpoints(originalWidth, isHero, isGallery, isMobileHero)

  const variants = {}
  const blurPlaceholder = await generateBlurPlaceholder(input, meta)

  for (const format of ['avif', 'webp', 'jpeg']) {
    variants[format] = {}
    for (const bp of breakpoints) {
      let formatConfig = getFormatConfig(isHero, isGallery, format)
      if (GRAPHIC_NAMES.has(name)) {
        formatConfig = GRAPHIC_FORMAT_CONFIG[format]
      } else if (HOME_PHOTO_NAMES.has(name)) {
        formatConfig = HOME_PHOTO_FORMAT_CONFIG[format]
      } else if (isHero && format === 'webp' && bp <= 768) {
        formatConfig = HERO_MOBILE_WEBP_CONFIG
      }
      const height = Math.round(bp / aspectRatio)

      const upscale = (isHero || isGallery) && bp > originalWidth
      let pipeline = input.clone().resize(bp, height, {
        fit: 'outside',
        withoutEnlargement: !upscale,
        kernel: sharp.kernel.lanczos3,
      })
      if (upscale) {
        pipeline = pipeline.sharpen({ sigma: 0.6, m1: 0.8, m2: 0.4 })
      } else if (isGallery) {
        pipeline = pipeline.sharpen({ sigma: 0.35, m1: 0.5, m2: 0.25 })
      }
      switch (format) {
        case 'avif':
          pipeline = pipeline.avif(formatConfig)
          break
        case 'webp':
          pipeline = pipeline.webp(formatConfig)
          break
        case 'jpeg':
          pipeline = pipeline.jpeg(formatConfig)
          break
      }
      const buf = await pipeline.toBuffer()
      // Images have immutable cache headers; changed bytes need a new URL.
      const hash = createHash('sha256').update(buf).digest('hex').slice(0, 10)
      const legacyFilename = `${name}-${bp}.${format}`
      const legacyPath = path.join(OUTPUT_DIR, legacyFilename)
      const unchanged = existsSync(legacyPath) && readFileSync(legacyPath).equals(buf)
      const filename = unchanged ? legacyFilename : `${name}-${bp}-${hash}.${format}`
      const outputPath = path.join(OUTPUT_DIR, filename)
      writeFileSync(outputPath, buf)

      const relPath = `/images/generated/${filename}`
      variants[format][bp] = relPath
    }
  }

  return {
    originalPath: `/images/${parsed.base}`,
    altBase: name,
    width: isHero || isGallery ? Math.max(originalWidth, ...breakpoints) : originalWidth,
    height: isHero || isGallery
      ? Math.round((Math.max(originalWidth, ...breakpoints) / aspectRatio))
      : originalHeight,
    aspectRatio,
    isHero,
    blurPlaceholder,
    variants,
  }
}

async function main() {
  if (!existsSync(OUTPUT_DIR)) {
    mkdirSync(OUTPUT_DIR, { recursive: true })
  }

  const selected = process.argv.find((arg) => arg.startsWith('--only='))?.slice(7)
  const selection = selected ? new RegExp(selected) : null
  // Match the narrow crop shown by object-fit: cover on the full-height phone hero.
  // Keep it reproducible whenever the main hero is replaced.
  if (!selection || selection.test('hero-background-image') || selection.test(MOBILE_HERO_NAME)) {
    await sharp(path.join(ROOT, 'hero-background-image.webp'))
      .rotate()
      .resize(960, 1920, { fit: 'cover', position: 'centre' })
      .webp({ quality: 95 })
      .toFile(path.join(ROOT, `${MOBILE_HERO_NAME}.webp`))
  }
  const imageFiles = readdirSync(ROOT, { recursive: true })
    .filter((f) => typeof f === 'string' && /\.(webp|png|jpg|jpeg)$/i.test(f))
    .filter((f) => !f.startsWith('generated') && !f.startsWith('gallery-hq'))
    .map((f) => path.join(ROOT, f))
    .filter((f) => !selection || selection.test(path.parse(f).name))

  console.log(`Processing ${imageFiles.length} images...`)

  const manifest = selection && existsSync(MANIFEST_PATH) ? JSON.parse(readFileSync(MANIFEST_PATH, 'utf8')) : {}
  let processed = 0

  for (const f of imageFiles) {
    try {
      const result = await processImage(f)
      manifest[result.originalPath] = result
      processed++
      console.log(`  [${processed}/${imageFiles.length}] ${path.basename(f)} → ${Object.keys(result.variants.avif || {}).length} sizes`)
    } catch (e) {
      console.error(`  ✗ ${path.basename(f)}: ${e.message}`)
    }
  }

  writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2))
  console.log(`\nDone! ${processed} images processed. Manifest written to ${MANIFEST_PATH}`)
}

main().catch(console.error)
