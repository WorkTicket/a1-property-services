import { cn } from '@/lib/utils'
import { siteImages } from '@/lib/images'

type LogoMarkProps = {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

/** Circle diameter + intrinsic img size (2x for retina sharpness). */
const sizeMap = {
  sm: { box: 'h-11 w-11', img: 44, pad: 'p-1' },
  md: { box: 'h-14 w-14', img: 56, pad: 'p-1.5' },
  lg: { box: 'h-16 w-16 sm:h-[4.5rem] sm:w-[4.5rem]', img: 80, pad: 'p-1.5 sm:p-2' },
} as const

export default function LogoMark({ size = 'md', className }: LogoMarkProps) {
  const { box, img, pad } = sizeMap[size]

  return (
    <div
      className={cn(
        'flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-black/[0.08]',
        box,
        pad,
        className,
      )}
    >
      <img
        src={siteImages.icon}
        alt="A1 Property Services logo"
        width={img}
        height={img}
        decoding="async"
        fetchPriority="low"
        className="h-full w-full object-contain object-center"
      />
    </div>
  )
}
