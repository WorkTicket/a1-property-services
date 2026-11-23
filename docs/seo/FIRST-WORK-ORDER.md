# First work order · Days 1–7

**Date opened:** 2026-11-22  
**Owner:** Kinexis / A1 ops  
**Goal:** Baseline visibility + ship organic page improvements on existing URLs. Do not set numerical lead growth commitments until qualified-lead baseline exists.

## Provisional CF landscaping ownership (recorded)

| URL | Role | Decision |
| --- | --- | --- |
| `/` | Broad “landscaping Cedar Falls / landscapers” + brand | **Primary** for broad nonbrand (Q3 click leader) |
| `/cedar-falls` | Coverage + service browsing by neighborhood | **Secondary hub** — retargeted away from identical company title race |
| `/landscaping-services-in-cedar-falls` | Hardscape + full-service hiring menu | **Money / menu page** — distinct H1 and project proof links |

Revisit after GSC page×query CSVs land in `docs/seo/baselines/`. No redirects in this pass.

## Shipped in repo (implementation pass)

- [x] Commercial snow primary on `/services/snow-removal` + city snow secondary copy (`cedar-falls/snow-removal`, `waterloo/snow-removal`)
- [x] Retaining wall estimate factors + hillside / cost-guide links
- [x] Patio install ↔ cost ↔ raised patio project links
- [x] Driveway install ↔ cost ↔ gallery project links
- [x] Waterloo hub + Waterloo landscaping article CTA
- [x] Landscape design / commercial landscaping / drainage / lawn vs maintenance differentiation
- [x] Planting-guide CTAs: `best-plants-for-iowa-landscapes`, `tree-planting-guide-cedar-falls`, `shrub-installation-foundation-plantings`
- [x] Quote response timing unified to “typically within 24 hours” (incl. QuoteForm)
- [x] Consolidation batch 0 doc (zero redirects)
- [x] Consolidation batch 1: exploratory city×service → `/services/{slug}` (see CONSOLIDATION-BATCH-1.md)
- [ ] CF landscaping owner locked with GSC (still provisional)
- [x] Production deploy — Worker Version `4af8c3d7-4d47-4727-ba0a-1fb81394c040` (commits `2505591` + `0263ebf`)

## Still blocked on you

1. **GSC CSVs** (latest + prior complete 28-day windows) → `docs/seo/baselines/` (see ACCESS-NOTES)
2. **Confirm discard** of labeled SEO QA lead (2026-11-22) if it landed in A1 inbox
3. **Commercial snow factual confirmation** (trigger inches, de-ice, hours) — see SNOW-FACTS-STATUS.md
4. **Ahrefs Free** organic-keyword export (secondary)

## Lead QA done in repo

- [x] Labeled form submit → `/thank-you` (LEAD-PATH-QA-2026-11-22.md)
- [x] Call `tel:` links inspected on contact

## Semrush Free (competitor)

- [ ] Domain Overview competitor top pages (≤10/day)
- [ ] Optional AI Visibility Checker ×3 for priority phrases

## Do not do without approval

- Batch redirects / noindex on the 189 audit candidates
- Expand city×service grid
- Claim production deploy without exact SHA + live checks
