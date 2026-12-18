/**
 * Anniversary helpers used for project-count increments only.
 * Do not surface a founding year, "EST. YYYY", or "X Years" on public pages.
 */
const ANNIVERSARY_MONTH = 11 // December (0-indexed)
const ANNIVERSARY_DAY = 10

export function establishedEyebrow(): string {
  return 'CEDAR FALLS · WATERLOO · IOWA'
}

export function servingSinceLabel(): string {
  return 'Locally Owned & Operated'
}

export function sinceYearPhrase(): string {
  return 'for years'
}

export function startedInYearPhrase(): string {
  return 'has been building yards'
}

export function getYearsSinceAnniversary(referenceYear: number, now: Date = new Date()): number {
  let years = now.getFullYear() - referenceYear
  const month = now.getMonth()
  const day = now.getDate()

  if (month < ANNIVERSARY_MONTH || (month === ANNIVERSARY_MONTH && day < ANNIVERSARY_DAY)) {
    years -= 1
  }

  return years
}

export function yearsInBusinessLabel(_now?: Date): string {
  return 'Local Crew'
}

export function yearsExperienceLabel(_now?: Date): string {
  return 'Local Experience'
}

export function yearsInBusinessPhrase(_now?: Date): string {
  return 'years of local work'
}

export function yearsInBusinessOverPhrase(_now?: Date): string {
  return 'years'
}
