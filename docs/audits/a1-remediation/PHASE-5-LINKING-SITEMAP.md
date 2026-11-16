# Phase 5 — Internal Linking & Sitemap Quality

**Status:** Complete (linking/sitemap/robots improvements; no mass URL removal/redirect/noindex)  
**Branch:** `cursor/phase-5-linking-sitemap-3916`  
**Depends on:** Phase 4 head (`cursor/phase-4-content-remediation-3916` / PR #6)

## Objective

Make site structure clearer for visitors and crawlers: valid internal links, organized location navigation, accurate sitemap generation, correct robots, and redirect integrity only for already-approved cases.

## Changes shipped

### 1) Internal linking (architecture)

| Change | File(s) |
| ------ | ------- |
| Market-tier city helpers (`getCitiesByMarketTier`, `getServiceAreaNavGroups`) | `lib/internal-linking.ts` |
| Nearby cities prefer same/higher-confidence tiers (exploratory peers with exploratory pages) | `getNearbyCitiesForPage` |
| Service→city related links: core first, exploratory capped + honest excerpts | `getCitiesForService` |
| City→service links: ranking hardscape no longer labeled as local city×service → CF URL | `getServicesForCity` |
| Complementary services on city pages skip ranking-consolidated hardscape for non-CF | `getComplementaryServicesForCity` |
| Broader gallery-category → service mapping for project related links | `galleryCategoryByService` |
| City hubs deep-link verified `/gallery/{slug}` case studies when tagged | `app/[city]/page.tsx` |
| City×service pages: remove flat “all other cities” strip; keep tier-aware nearby + city hub CTA | `app/[city]/[service]/page.tsx` |

Navbar remains service-focused (no city dump). Contact / quote / gallery hub inbound links preserved.

### 2) Location navigation

Footer and `/services` “Service Areas” sections now use **Core service area** vs **Additional towns we review** groups from `getServiceAreaNavGroups()`, with notes that exploratory jobs are case-by-case. Does not imply unavailable local hardscape URLs.

HTML `/site-map` groups core vs exploratory hubs the same way (`lib/site-urls.ts`).

### 3) Sitemap

- Still generated from route/data architecture via `getAllSiteUrls()` / `getSitemapUrls()`.
- Explicit `SITEMAP_EXCLUDED_PATHS` defense (thank-you, consolidated `/services/{hardscape}`).
- Apex host only; no www locs.
- **No mass URL removal.** Exploratory city×service URLs remain listed; priority lowered (`~0.35` programmatic / `~0.45` hub) vs core (`0.6` / `0.7–0.9`).
- Current loc count remains **418** (parity with Phase 1 baseline).

### 4) Robots

- Single SoT: `lib/robots-policy.mjs` (`ROBOTS_DISALLOW`, `AI_CRAWLERS`, `formatRobotsTxt`).
- `app/robots.ts` and `worker/index.js` both consume it (eliminates dual hardcoded drift).
- Production sitemap reference: `https://a1pslandscape.com/sitemap.xml`.
- Disallow: `/api/`, `/thank-you`, `/?s=` — no accidental asset blocking.
- New gate: `npm run validate:robots` (wired into `build:deploy` / `build:deploy:fast` / `build:all`).
- Postbuild asserts robots disallow + apex sitemap; sitemap bans consolidated hardscape service paths.

### 5) Redirects

- **No new mass redirects.** Existing migration / ranking consolidations unchanged.
- `validate:redirects` remains the integrity check for approved maps only.

## Approval-needed items (not applied)

Documented for A1 / later phases — do **not** apply without approval:

1. **Shrink sitemap / `generateStaticParams`** for the 189 CONSOLIDATE city×service URLs (see `consolidation-recommendations.md`). Smaller accurate set preferred after approval.
2. **301 packages** for exploratory or secondary city×service children → city hub or `/services/{slug}`.
3. **Broad noindex** on thin programmatic pairs.
4. **Sitewide canonical** flip city×service → service hub.
5. Creating local hardscape URLs for non-CF cities (today they stay on CF ranking landings by design).

## Gate status

| Check | Result |
| ----- | ------ |
| `validate:location-data` | Pass (exploratory warnings expected) |
| `validate:metadata` | Pass |
| `validate:robots` | Pass |
| `tsc --noEmit` | Pass |
| Mass URL removal / new mass redirects / broad noindex | Not applied |

## Completion summary

- Linking and location nav are tier-aware and hardscape-honest.
- Sitemap remains complete but priority-weighted; exclusions hardened.
- Robots unified Worker ↔ Next.
- Phase 6 (UX/mobile/a11y) not started.
