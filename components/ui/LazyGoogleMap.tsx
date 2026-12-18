import { siteConfig } from '@/lib/metadata'
import { cn } from '@/lib/utils'

const LOCATION_MAP_SRC = '/images/location-map.webp'

type LazyGoogleMapProps = {
  title?: string
  className?: string
}

function getGoogleMapsPlaceUrl(): string {
  return `https://www.google.com/maps/search/?api=1&query_place_id=${siteConfig.googlePlaceId}`
}

/** Static map image — no click-to-load facade, no Maps iframe/JS on page load. */
export default function LazyGoogleMap({
  title = 'A1 Property Services location',
  className = 'h-[320px] w-full md:h-[420px]',
}: LazyGoogleMapProps) {
  const { address } = siteConfig
  const href = getGoogleMapsPlaceUrl()
  const label = `${address.street}, ${address.city}, ${address.state} ${address.zip}`

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn('group relative block overflow-hidden bg-brand-stone', className)}
      aria-label={`Open ${title} in Google Maps`}
    >
      <img
        src={LOCATION_MAP_SRC}
        alt={`Map showing ${label}`}
        width={960}
        height={640}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
      />
      <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent px-4 pb-3 pt-10 text-sm font-semibold text-white">
        {label}
        <span className="mt-0.5 block text-xs font-medium text-white/85">Open in Google Maps</span>
      </span>
    </a>
  )
}
