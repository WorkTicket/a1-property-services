import { Star } from 'lucide-react'

/** Static badge — avoids "Loading reviews…" → live text swap CLS in the hero. */
export default function GoogleReviewBadge() {
  return (
    <div className="flex items-center justify-center gap-2 text-sm text-white/80">
      <span className="flex text-brand-gold">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-current" />
        ))}
      </span>
      <span>5 Google Reviews &middot; 5 Stars</span>
    </div>
  )
}
