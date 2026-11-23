# Consolidation batch 1 — exploratory city×service → service canonicals

**Date:** 2026-11-22  
**Status:** Applied in code (generateStaticParams skip + sitemap omit + 301 map). Secondary markets untouched.

## Scope

| City (exploratory) | Action | Destination pattern |
| --- | --- | --- |
| waverly | 301 all non-ranking `/{city}/{service}` | `/services/{service}` |
| denver | 301 all non-ranking `/{city}/{service}` | `/services/{service}` |
| jesup | 301 all non-ranking `/{city}/{service}` | `/services/{service}` |
| parkersburg | 301 all non-ranking `/{city}/{service}` | `/services/{service}` |
| dike | 301 all non-ranking `/{city}/{service}` | `/services/{service}` |

City hubs (`/waverly`, `/denver`, …) **remain live**. Ranking hardscape city×service URLs already 301 to ranking landings (batch 0 / migration map).

## Evidence basis (without GSC access)

- Market registry marks these five as `exploratory` / `investigate` (outside confirmed Black Hawk core).
- Pages were templated interpolations with no verified local projects (`hasVerifiedLocalProjects=false`).
- Thin city×service matrix diluted crawl budget vs service canonicals that carry shared intent.
- GSC property access was unavailable for the implementing account; batch limited to exploratory only.

## Guardrails honored

1. No mass 301 of primary/secondary city×service URLs.
2. No noindex of city hubs.
3. Ranking landings and CF/Waterloo authored snow/lawn pages unchanged.
4. Internal links use `getCityServicePageHref` → `/services/{slug}` for exploratory cities.

## Reversal

1. Remove `exploratoryCityServiceRedirects` from `lib/migration-redirects.mjs`.
2. Restore `generateStaticParams` / sitemap to include exploratory city×service (or revert `isLiveCityServiceRoute` exploratory branch).
3. Regenerate redirects (`npm run generate:redirects`) and redeploy.

## Not in this batch (still gated)

- Secondary markets (hudson, dunkerton, evansdale, la-porte-city, elk-run-heights) city×service keep.
- CF landscaping triad ownership: provisional content differentiation only.
- Any 301 requiring GSC click/impression proof for secondary or primary URLs.
