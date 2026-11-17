# Phase 9 — Automated Regression Test Coverage

**Status:** Complete (honest coverage; no over-claims)  
**Branch:** `cursor/phase-9-regression-tests-3916`  
**Depends on:** Phase 8 head (`cursor/phase-8-engineering-security-3916` / PR #10)  
**Audit window:** 2026-11-16

## Objective

Keep Phases 2–8 corrections from regressing. Tests mirror the real architecture (static export + Worker + shared `lib/` SoT). Do not claim CI coverage of visual design, field CWV, or production lead submission.

## How to run

| Command | What it runs | Needs `out/`? |
| ------- | ------------ | ------------- |
| `npm run test:phase9:source` | location-data, metadata, robots, sitemap (source), redirects | No |
| `npm run test:phase9` | All of the above + `postbuild:validate` + `link:health` + Playwright smoke | **Yes** |
| `npm run validate:location-data` | Architecture + content honesty | No |
| `npm run validate:metadata` | Titles/descriptions/H1/OG/canonical samples | No |
| `npm run validate:robots` | Shared robots policy drift | No |
| `npm run validate:sitemap` | Approved URL list ↔ `out/sitemap.xml` | Artifact optional (warns if missing) |
| `npm run validate:redirects` | Migration redirect map | No |
| `npm run postbuild:validate` | Built HTML meta/canonical/sitemap/robots/tags | Yes |
| `npm run link:health` | Broken links, breadcrumbs, location mismatches, orphans | Yes |
| `npm run test:smoke` | Playwright Phase 9 smoke (`BASE_URL` or default `:4173`) | Served `out/` |

Full suite starts `npx serve out -l 4179` when `BASE_URL` is unset.

## Inventory — existing vs added

### Existing (earlier phases) — retained

| Suite | Covers |
| ----- | ------ |
| `validate:location-data` | Registry ↔ cities; county match; legacy consolidations; authored copy; project city/service links; fabricated claim patterns; gallery-linked evidence |
| `validate:metadata` | City×service title/description uniqueness vs service pages; city in title/H1/description; SERP length |
| `validate:robots` | Worker + `app/robots.ts` share `lib/robots-policy.mjs`; disallow thank-you/api; apex sitemap |
| `validate:redirects` | Migration redirect integrity |
| `postbuild:validate` | Built HTML titles/H1/descriptions/canonicals; Ads/GA tags; duplicate meta; thank-you noindex; sitemap banned paths; robots.txt |
| `link:health` | Broken internal links; redirect chains; orphans; canonical self-match; related-service density; coarse sitemap vs pages |
| `phase6-a11y-smoke.mjs` | Skip link, mobile nav, quote a11y attrs, gallery slider/modal, desktop tel name |

### Added / extended in Phase 9

| Artifact | Change |
| -------- | ------ |
| `scripts/validate-sitemap.ts` | **New** — approved `getSitemapUrls()` list (418) must be apex-only, exclude robots-disallowed/excluded paths; built `out/sitemap.xml` loc set must match exactly |
| `scripts/validate-metadata.ts` | **Extended** — OG images; `generatePageMetadata` samples for `/`, service, city×service, contact (canonical/OG); thank-you `noIndex` |
| `scripts/validate-location-service-data.ts` | **Extended** — investigative markets must not match “confirmed core area” copy patterns |
| `scripts/link-health-check.mjs` | **Extended** — BreadcrumbList JSON-LD destinations (1227 items); city-hub → other-city×service mismatch; inbound checks for important pages |
| `scripts/phase9-regression-smoke.mjs` | **New** — home/service/location/FAQ/gallery/contact; quote **mocked** `/api/contact` (no production lead) |
| `scripts/run-phase9-regression.mjs` | **New** — orchestrator |
| `package.json` | `validate:sitemap`, `test:smoke`, `test:phase9`, `test:phase9:source` |

## Actual results (this branch, 2026-11-16)

Command: `npm run test:phase9` (existing `out/` from prior production build)

| Step | Result |
| ---- | ------ |
| `validate:location-data` | Pass (0 errors; 5 exploratory-market **warnings**) |
| `validate:metadata` | Pass (0 errors) |
| `validate:robots` | Pass |
| `validate:sitemap` | Pass — **418** approved = **418** built locs |
| `validate:redirects` | Pass |
| `postbuild:validate` | Pass |
| `link:health` | Pass — **0** broken links; breadcrumbs OK; no location mismatches; 4 **warnings** (`/_not-found` canonical/sitemap noise; one service related-link density) |
| Playwright smoke | **21/21 PASS** |

Quote flow: client empty-submit a11y checked; successful path mocked to `{ success: true }` then client navigated to `/thank-you` — **no real lead emailed**.

## Boundaries / not covered

1. **Not** a full WCAG audit or axe suite across 400+ pages.  
2. **Not** Lighthouse/CWV regression gates (Phase 7 / LHCI workflow).  
3. **Not** live production HTTP checks (CF bot challenges from CI agents).  
4. **Not** HubSpot embed deep testing.  
5. **Not** visual/regression screenshots.  
6. Exploratory city warnings are **expected**, not failures.  
7. `out/_not-found` sitemap warning is Next export noise — not treated as error.  
8. Phase 6 smoke script remains; Phase 9 smoke is the preferred broader suite.

## Gate status

| Check | Result |
| ----- | ------ |
| Location / honesty automation | Pass |
| Metadata / OG / canonical samples | Pass |
| Sitemap approved-list parity | Pass |
| Internal links + breadcrumbs + location mismatch | Pass (0 errors) |
| Playwright rendering/a11y smoke | Pass 21/21 |
| No fabricated production leads | Pass (mocked API) |
| Coverage claims honest | Pass |
| Phase 10 started | **No** |
