import sharp from 'sharp'
import { writeFileSync } from 'fs'
import path from 'path'

const lat = 42.5023376
const lon = -92.4409745
const zoom = 15
const outW = 960
const outH = 640
const tileSize = 256

function lon2x(lonVal, z) {
  return ((lonVal + 180) / 360) * Math.pow(2, z)
}

function lat2y(latVal, z) {
  const rad = (latVal * Math.PI) / 180
  return (
    ((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) *
    Math.pow(2, z)
  )
}

const cx = lon2x(lon, zoom)
const cy = lat2y(lat, zoom)
const centerPxX = cx * tileSize
const centerPxY = cy * tileSize
const left = centerPxX - outW / 2
const top = centerPxY - outH / 2
const x0 = Math.floor(left / tileSize)
const y0 = Math.floor(top / tileSize)
const x1 = Math.floor((left + outW - 1) / tileSize)
const y1 = Math.floor((top + outH - 1) / tileSize)

const tiles = []
for (let ty = y0; ty <= y1; ty++) {
  for (let tx = x0; tx <= x1; tx++) {
    tiles.push({ tx, ty })
  }
}

async function fetchTile(tx, ty) {
  const url = `https://tile.openstreetmap.org/${zoom}/${tx}/${ty}.png`
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'A1PropertyServicesWebsite/1.0 (static location map)',
    },
  })
  if (!res.ok) throw new Error(`tile ${tx},${ty} ${res.status}`)
  return Buffer.from(await res.arrayBuffer())
}

const fetched = []
for (const t of tiles) {
  const buf = await fetchTile(t.tx, t.ty)
  fetched.push({ ...t, buf })
  await new Promise((r) => setTimeout(r, 120))
}

const composites = fetched.map(({ tx, ty, buf }) => ({
  input: buf,
  left: Math.round(tx * tileSize - left),
  top: Math.round(ty * tileSize - top),
}))

const markerSvg = Buffer.from(`<svg width="40" height="52" xmlns="http://www.w3.org/2000/svg">
  <path d="M20 0C9 0 0 9 0 20c0 14 20 32 20 32s20-18 20-32C40 9 31 0 20 0z" fill="#9E1B24"/>
  <circle cx="20" cy="20" r="8" fill="#fff"/>
</svg>`)

const base = await sharp({
  create: {
    width: outW,
    height: outH,
    channels: 3,
    background: { r: 230, g: 230, b: 230 },
  },
})
  .composite([
    ...composites,
    {
      input: markerSvg,
      left: Math.round(outW / 2 - 20),
      top: Math.round(outH / 2 - 52),
    },
  ])
  .png()
  .toBuffer()

const root = path.resolve('public/images')
writeFileSync(path.join(root, 'location-map.png'), base)
const webp = await sharp(base).webp({ quality: 82 }).toBuffer()
writeFileSync(path.join(root, 'location-map.webp'), webp)
console.log('wrote location-map.png + .webp', base.length, webp.length)
