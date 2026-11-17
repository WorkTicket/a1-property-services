# Phase 7 — Performance & Core Web Vitals

**Status:** Complete (measured baselines + evidenced fixes only; no invented scores)  
**Branch:** `cursor/phase-7-performance-3916`  
**Depends on:** Phase 6 head (`cursor/phase-6-ux-accessibility-3916` / PR #8)  
**Audit window:** 2026-11-16 (lab). Field CrUX/PSI unavailable this run (PageSpeed Insights API quota exceeded).

## Scope

1. Measure production and/or local production build with Lighthouse (mobile + desktop) on homepage, representative service, location, and contact/quote pages.  
2. Record LCP, CLS, FCP, TBT, Speed Index (INP not available in lab Lighthouse).  
3. Fix only evidenced bottlenecks without sacrificing design, forms, or tracking.  
4. Make CI builds resilient to Google Fonts egress (`next/font` Inter fetch flake).  
5. Do **not** start Phase 8.

## Tooling & profiles

| Item | Value |
| ---- | ----- |
| Tool | Lighthouse CLI **13.6.0** (Chrome Headless 157) |
| Lab method | Default LH throttling (`simulate`); mobile CPU 4×; desktop preset |
| Mobile viewport | 412×823 (LH default mobile emulation) |
| Desktop viewport | 1350×940 (`--preset=desktop`) |
| Local host | `http://127.0.0.1:4177` serving `out/` after `next build` (+ `rocket:optimize` for final spot-checks) |
| Production host | Requested `https://www.a1pslandscape.com`; Chrome often finalized on apex `https://a1pslandscape.com` |
| Raw JSON | `reports/lighthouse/phase7*` (gitignored; retained on agent disk) |

**INP:** Not reported by Lighthouse lab. Use CrUX / RUM after deploy for field INP.  
**Field (CrUX):** Not obtained — PSI returned HTTP 429 quota exceeded. No fabricated field percentiles.

## Production lab (mobile) — live site before this PR deploys

Captured 2026-11-16. Treat as **pre-deploy** production (still on Google-font build + uncompressed homepage service icons). Scores vary run-to-run (CDN, HubSpot, challenge pages).

| Page | Final URL | Perf | LCP | FCP | CLS | TBT | SI |
| ---- | --------- | ---- | --- | --- | --- | --- | --- |
| Home | `https://a1pslandscape.com/` | 94 | 2.05s | 2.05s | 0.000 | 126ms | 3.99s |
| Service | `…/services/landscape-installation` | 83 | 4.23s | 2.08s | 0.000 | 84ms | 3.36s |
| Location | `…/waterloo` | 88 | 3.45s | 2.12s | 0.000 | 91ms | 3.33s |
| Contact | `…/contact` | 54* | 12.90s* | 10.73s* | 0.000 | 126ms | 21.92s |

\*Contact outlier vs an earlier prod mobile run (perf **97**, LCP **2.50s**). Likely third-party / bot-challenge noise — **not** treated as a regression caused by this branch.

Earlier same-day prod mobile snapshot (pre-CLS investigation) also showed location **CLS 0.431** with footer attributed — matches the LazyGoogleReviews placeholder bug fixed below (production had not yet received the reserve-height fix).

## Local production build — before Phase 7 code changes

Baseline folder: `reports/lighthouse/phase7` (fonts still `next/font/google` in that tree’s starting commit; first local runs after branching). Representative pages:

| Page | Device | Perf | LCP | FCP | CLS | TBT | SI |
| ---- | ------ | ---- | --- | --- | --- | --- | --- |
| `/` | Mobile | 99 | 0.95s | 0.95s | 0.000 | 93ms | 0.95s |
| `/` | Desktop | 100 | 0.28s | 0.28s | 0.000 | 0ms | 0.28s |
| `/services/landscape-installation` | Mobile | 91 | 3.49s | 0.95s | 0.000 | 91ms | 0.95s |
| `/services/landscape-installation` | Desktop | **79** | 0.87s | 0.27s | **0.450** | 0ms | 0.47s |
| `/waterloo` | Mobile | 94 | 3.05s | 0.95s | 0.000 | 44ms | 0.95s |
| `/waterloo` | Desktop | 100 | 0.68s | 0.28s | 0.000 | 0ms | 0.28s |
| `/contact` | Mobile | 92 | 3.24s | 0.80s | 0.000 | 104ms | 0.80s |
| `/contact` | Desktop | 100 | 0.73s | 0.23s | 0.000 | 0ms | 0.23s |

Mid-run after icon compression only (`phase7-after`): desktop **service + location** both hit **CLS 0.450** / perf ~79–80; homepage image-delivery savings dropped from **~1,433 KiB → ~171 KiB**.

## Local production build — after Phase 7 fixes

Folder: `reports/lighthouse/phase7-final` (fetch ~2026-11-16T21:52Z). Trailing-slash URLs. Self-hosted fonts + compressed icons + reviews CLS reserve.

| Page | Device | Perf | LCP | FCP | CLS | TBT | SI |
| ---- | ------ | ---- | --- | --- | --- | --- | --- |
| `/` | Mobile | **100** | 0.95s | 0.95s | **0.000** | 71ms | 0.95s |
| `/` | Desktop | 100 | 0.29s | 0.29s | 0.000 | 0ms | 0.29s |
| `/services/landscape-installation/` | Mobile | 91 | 3.47s | 1.04s | **0.000** | 51ms | 1.04s |
| `/services/landscape-installation/` | Desktop | **99** | 0.87s | 0.28s | **0.000** | 0ms | 0.34s |
| `/waterloo/` | Mobile | 94 | 3.06s | 1.01s | **0.000** | 35ms | 1.01s |
| `/waterloo/` | Desktop | **100** | 0.68s | 0.27s | **0.000** | 0ms | 0.27s |
| `/contact/` | Mobile | 94 | 3.02s | 0.89s | **0.000** | 89ms | 0.89s |
| `/contact/` | Desktop | 100 | 0.66s | 0.23s | 0.000 | 0ms | 0.23s |

Post-`rocket:optimize` spot-check: home mobile still **100** / CLS **0**; waterloo desktop **100** / CLS **0**.

### Before → after (claimed improvements only where measured)

| Change | Evidence |
| ------ | -------- |
| Desktop service perf 79 → 99; CLS 0.45 → 0 | Same URL family, LH desktop, after reviews reserve (+ related CLS work) |
| Desktop location mid-run 80/CLS 0.45 → final 100/CLS 0 | Same |
| Homepage service-icon delivery waste ~1,433 KiB → ~171 KiB | LH `image-delivery-insight` before/after on local home mobile |
| CI Google Fonts build flake | `next/font/google` Inter → `next/font/local` (no `fonts.googleapis.com` in `out/`) |

Mobile LCP on service/location/contact remains ~3.0–3.5s under lab throttle; heroes already `eager` + `fetchpriority=high` + AVIF/WebP. **No LCP win claimed** beyond measurement.

## Bottlenecks inspected

| Finding | Evidence | Action |
| ------- | -------- | ------ |
| Homepage service icons oversized for display size | LH image-delivery ~1.4 MiB waste; files were full-bleed WebPs used at ~card size | Re-encoded `public/service-icons/*.webp` (~240px wide) + `public/images/icon.webp`; updated `HomeServices` width/height |
| CLS ~0.45 attributed to `<footer>` on long pages | Layout-shift attribution + Playwright height measure: reviews section **~1377px mobile / ~789px desktop** vs placeholder `min-h-[36rem]/[28rem]` | Raised `LazyGoogleReviews` reserve to `min-h-[88rem] md:min-h-[52rem]` |
| CI / LHCI build fails fetching Google Inter | Known null parse in Google font loader when egress blocked | Self-host Inter 400/500/600 + Playfair Bold via `next/font/local` (`app/fonts/`, documented in README) |
| Unused JS ~48–81 KiB | LH opportunity on service/location/contact | **Not removed** — includes deferred analytics / HubSpot contact form; preserving tracking/forms |
| Mobile LCP hero images ~3s lab | LCP node = hero `<img>` with correct priority hints; local TTFB tiny | No further compression of design heroes in this phase |
| Prod contact LCP outliers | 2.5s vs 12.9s across runs | Documented variance; no form/script removal |

## Code changes

1. **`app/layout.tsx`** — `localFont` for Inter + Playfair; comment notes CI resilience.  
2. **`app/fonts/*`** — Self-hosted woff2 + license README (SIL OFL).  
3. **`public/service-icons/*.webp`**, **`public/images/icon.webp`** — Smaller display-appropriate assets.  
4. **`components/sections/HomeServices.tsx`** — Intrinsic width/height match compressed icons.  
5. **`components/ui/LazyGoogleReviews.tsx`** — Measured CLS placeholder heights.

## CI note (Performance Budget Check)

Workflow: `.github/workflows/performance.yml` → `npm run build:deploy:fast` then `@lhci/cli` autorun (`.lighthouserc.js`).

Previous flake: **build-time** `next/font/google` Inter fetch (null parse), including docs-only PRs. Self-hosting removes that network dependency. LHCI assertions themselves are unchanged; this PR does not claim a green CI run until GitHub Actions executes on the stacked branch.

`rocket-optimize` still extracts `@font-face` rules (verified **4** rules from local fonts) into `/_next/static/css/rocket-fonts.css`.

## Gate status

| Check | Result |
| ----- | ------ |
| Actual measurements recorded (URLs, dates, devices) | **Pass** |
| Lab metrics LCP/FCP/CLS/TBT/SI | **Pass** (INP N/A in lab) |
| Field CrUX/PSI | **Blocked** — PSI quota 429; not invented |
| Evidenced fixes only | **Pass** |
| Font CI resilience | **Implemented** (verify on PR CI) |
| Design / forms / tracking preserved | **Pass** (no HubSpot/analytics removal) |
| Phase 8 started | **No** |

## Honest limits

1. Single-run lab scores; ±variance expected.  
2. No field INP/CrUX this phase.  
3. Production contact score is noisy; prefer local build + median LHCI after merge.  
4. Remaining mobile LCP ~3s is largely simulated throttle on already-optimized heroes — further gains need field data or hero strategy changes (out of “evidenced only” unless measured).  
5. `total-byte-weight` / unused-JS warnings in `.lighthouserc.js` may still warn; performance category floor is 0.90.
