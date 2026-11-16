# Phase 4 — Location / Service Content Remediation

**Status:** Complete (implementation + recommendations; no mass consolidate/redirect/noindex)  
**Branch:** `cursor/phase-4-content-remediation-3916`  
**Depends on:** Phase 3 head (`cursor/phase-3-technical-seo-3916`)

## Objective

Make KEEP/IMPROVE location and service pages useful without fake city-name substitution. Fix the generation source so uniqueness is honest (shared service substance + factual location/evidence slots), not invented local essays.

## What changed

### Architecture — `lib/city-service-content.ts`

New content composer `buildCityServicePageContent(city, service)` separates:

| Slot | Source | Rule |
| ---- | ------ | ---- |
| Service substance | `lib/services.ts` (`longDesc`, problems, process, benefits, materials) | Shared and truthful for every city |
| Intro / availability | Authored override **or** honest market-tier paragraph | No “years in {city}” substitution |
| Company promise | Shared HQ facts (`SHARED_COMPANY_FACTS`) | Does not claim years serving the page city |
| Service area | Market registry + county/population facts | Exploratory markets use case-by-case language |
| Evidence | Verified `projectCaseStudies` filtered by city+service | Empty → explicit gap note; never fabricated |
| FAQs | Service FAQs by default; city-hub FAQs only when authored city×service copy exists | Stops cloning city FAQs onto every thin service page |
| Detail location phrase | City name only when authored or verified projects exist | Otherwise accurate service-area phrasing |

### Template — `app/[city]/[service]/page.tsx`

Removed:

- `sinceYearPhrase()` used as “doing {service} in {city} since …”
- “neighborhoods in between” boilerplate
- Merging city-hub FAQs onto every templated city×service page

Added / restructured (only when useful):

- Honest intro + company promise
- Service detail sections (problems / process / materials) with careful location phrasing
- Service-area block with market-aware copy
- Evidence section (gallery links or gap note + gallery CTA)
- Estimate CTA preserved

### City hubs — trust points

`getCityTrustPoints` now softens exploratory (`investigate`) markets so hubs do not claim confirmed local familiarity or city-specific reputation without verification. Hardscape ranking-consolidation notes from Phase 2 remain.

### Validation

`npm run validate:location-data` now also runs Phase 4 content-honesty checks (banned fabricated-claim patterns, gallery-linked evidence, exploratory case-by-case language).

## KEEP / IMPROVE coverage

From Phase 1 inventory (unchanged classifications):

| Set | Count | Phase 4 treatment |
| --- | ----- | ----------------- |
| IMPROVE city×service (CF + Waterloo) | 38 | Template remodeled via content composer; evidence linked when verified |
| IMPROVE `/services/{slug}` | 19 | Meta distinctness already Phase 3; pages already carry process/problems/gallery — no mass invented copy |
| IMPROVE city hubs | 6 | Trust-point honesty for exploratory vs served; hardscape URL honesty retained |
| CONSOLIDATE city×service | 189 | **Not deleted.** Same honest template applies so live URLs are less deceptive; consolidation still approval-gated |

Authored unique city×service copy today: **1** (`/cedar-falls/lawn-care`).  
Verified city×service project evidence today: **2** pairs (`cedar-falls/lawn-care`, `cedar-falls/landscape-installation`).

## What we did **not** do

- No fabricated projects, reviews, neighborhoods, years-in-city, addresses, stats, or guarantees
- No automated city-name essay substitution as the uniqueness strategy
- No mass consolidate / redirect / noindex (see updated `consolidation-recommendations.md`)
- Phase 5 (internal linking / sitemap) not started

## Deliverables

| File | Role |
| ---- | ---- |
| `PHASE-4-CONTENT-REMEDIATION.md` | This report |
| `content-gap-report.md` | Missing evidence / authored copy A1 should provide |
| `content-review-checklist.md` | Human review checklist before claiming local uniqueness |
| `consolidation-recommendations.md` | Updated with Phase 4 implementation findings (recs only) |

## Gate status

| Check | Result |
| ----- | ------ |
| `validate:location-data` (incl. content honesty) | Pass (0 errors; exploratory market warnings expected) |
| Design / forms / CTAs / galleries / FAQ accordion | Preserved |
| Mass URL removals | Not applied |

## Completion summary

- **Pages improved (structure/honesty):** all dynamic city×service routes via shared composer; exploratory city-hub trust points; evidence slot for verified pairs.
- **Gaps documented:** 227 city×service pairs lack authored local copy; 226 lack verified local projects for that pair — see `content-gap-report.md`.
- **Consolidation:** recommendations refined; still approval-only.
