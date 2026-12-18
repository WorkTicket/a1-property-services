export const COOKIE_CONSENT_KEY = 'a1_cookie_consent'
export const COOKIE_CONSENT_EVENT = 'a1-cookie-consent'

export type CookieConsent = 'accepted' | 'rejected'

export function getCookieConsent(): CookieConsent | null {
  if (typeof window === 'undefined') return null
  try {
    const value = localStorage.getItem(COOKIE_CONSENT_KEY)
    if (value === 'accepted' || value === 'rejected') return value
  } catch {
    /* private mode / blocked storage */
  }
  return null
}

export function setCookieConsent(value: CookieConsent) {
  try {
    localStorage.setItem(COOKIE_CONSENT_KEY, value)
  } catch {
    /* ignore */
  }
  applyGtagConsent(value)
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(COOKIE_CONSENT_EVENT, { detail: value }))
  }
}

/**
 * Sync Google Consent Mode after the banner choice.
 * Analytics stays granted; only ad storage flips with accept/reject.
 * Ads `gtag('config', AW-…)` is deferred until accept so the Ads bundle
 * is not downloaded on first visit (Consent Mode alone still pulled it).
 */
export function applyGtagConsent(value: CookieConsent) {
  if (typeof window === 'undefined') return
  if (typeof window.gtag !== 'function') return
  const ads = value === 'accepted' ? 'granted' : 'denied'
  window.gtag('consent', 'update', {
    ad_storage: ads,
    ad_user_data: ads,
    ad_personalization: ads,
    analytics_storage: 'granted',
  })
  if (value === 'accepted') {
    const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID
    if (typeof adsId === 'string' && /^AW-\d+$/i.test(adsId)) {
      window.gtag('config', adsId)
    }
  }
}

/** GA4 measurement is on by default; ads still need accept. */
export function hasAnalyticsConsent(): boolean {
  return true
}
