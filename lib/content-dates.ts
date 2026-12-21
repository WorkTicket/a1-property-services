/** Sitewide content refresh date used for dateModified / article:modified_time. */
export const CONTENT_MODIFIED_DATE = '2026-12-20'

/** Open Graph / article modified time in the business timezone (America/Chicago). */
export const CONTENT_MODIFIED_TIME = '2026-12-20T00:00:00-06:00'

/**
 * Original publish date for the eight live /learn guides.
 * Matches the Next.js site launch that first published these articles.
 */
export const LEARN_PUBLISHED_DATE = '2026-06-28'

export function formatContentDate(dateStr: string, style: 'long' | 'short' = 'long'): string {
  const [year, month, day] = dateStr.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: style === 'long' ? 'long' : 'short',
    day: 'numeric',
  })
}
