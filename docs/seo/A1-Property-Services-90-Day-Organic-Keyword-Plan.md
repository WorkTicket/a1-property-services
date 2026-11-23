# A1 Property Services · 90-day organic keyword plan

**Property:** a1pslandscape.com  
**Market:** Cedar Falls and Waterloo, Iowa (Black Hawk County)  
**Prepared:** November 22, 2026  
**Primary outcome:** Qualified calls and estimate requests for work the crew wants and can serve.  
**Visibility goal:** Raise local impressions/clicks toward a **2–4% CTR** on prioritized nonbrand queries; treat ~20 Google clicks/day as a stretch north star, not a week-one KPI.

## Tool stack ($0 / already available)

| Need | Tool |
| --- | --- |
| Competitor keywords / top pages | Semrush Free (Domain Overview; ~10 queries/day) |
| Technical audits (A1 + KINEXIS + Preferred Plumbing) | Ahrefs Free (verified-site crawl credits) |
| Competitor backlinks | Bing Webmaster Tools |
| Keyword ideas | Ahrefs Free Keyword Generator + Google Keyword Planner |
| Rankings / actual Google clicks | Google Search Console (primary). Semrush Free can track 10 keywords. |
| AI search visibility | Semrush AI Visibility Checker (3 checks/day) |

**Rule:** Ahrefs US organic keyword counts are secondary. Scorecard = GSC clicks/impressions/CTR/position + qualified calls, estimates, booked jobs.

## Executive priorities

1. **This week:** Fresh GSC baseline (complete 28-day windows). Verify mobile lead delivery. Audit commercial snow quote path while winter demand is relevant.
2. **First organic improvements:** Choose which Cedar Falls page owns broad landscaping. Update retaining-wall service + cost guide as a pair with real Cedar Falls project links.
3. **Then:** Strengthen Waterloo hub with verified evidence. Improve patio/drainage clusters before expanding city-service pages.
4. **Measure business outcomes:** Keep Ahrefs keyword counts as a checkpoint only.

## Baseline facts (historical)

| Evidence | Readout |
| --- | --- |
| A1 Q3 (Jul–Sep 2026) | 151 Google Web Search clicks / ~22,900 impressions (~0.7% CTR) vs Q2 55 / ~8,500 |
| Q3 pages | Homepage 42 clicks; three Iowa planting guides 35 combined |
| Q3 visible queries | `retaining wall cedar falls` 2/31; `landscapers near me` 1/64; `snow removal cedar falls` 1/8; brand `a1 property services` 8/144 |
| Live sitemap | 418 URLs; CF and Waterloo each have 20 city routes |
| Overlap hypothesis | `/`, `/cedar-falls`, `/landscaping-services-in-cedar-falls` all self-canonical and title for CF landscaping |
| Ahrefs dashboard (supplied) | 1 detected organic keyword, ~0.49 estimated traffic, Health 100 — record date/scope on next export |
| Audit | 189 consolidation candidates — **URL-by-URL review before any redirect/noindex** |

## Keyword-to-page map (existing URLs only)

| Priority | Candidate terms | Proposed owner | First move |
| --- | --- | --- | --- |
| P0 | landscaping Cedar Falls IA, landscapers Cedar Falls | Decide among `/`, `/cedar-falls`, `/landscaping-services-in-cedar-falls` | Confirm with page-by-query before titles/redirects |
| P0 | commercial snow removal / plowing Cedar Falls / Cedar Valley | `/services/snow-removal` | Commercial quote path; compare `/cedar-falls/snow-removal` |
| P0 | retaining wall contractor / installation Cedar Falls | `/retaining-wall-in-cedar-falls` | Project proof + estimate CTA; pair with cost guide |
| P0 | retaining wall cost / replacement cost Cedar Falls | `/blog/retaining-wall-cost-cedar-falls` | Link to service + gallery project |
| P1 | landscaping Waterloo | `/waterloo` | Verified Waterloo evidence |
| P1 | paver patio installation / contractor Cedar Falls | `/paver-patio-installation` | Process + gallery |
| P1 | paver patio cost Cedar Falls | `/blog/patio-cost-guide-cedar-falls` | Estimate path + install link |
| P1 | landscape design Cedar Falls / Cedar Valley | `/services/landscape-design` | Hiring intent; cost article owns budget |
| P1 | commercial landscaping Cedar Falls / Cedar Valley | `/services/commercial-landscaping` | Keep snow distinct; check city page |
| P1 | commercial snow Waterloo | `/waterloo/snow-removal` (conditional) | Only if real local detail/demand |
| P2 | yard drainage Cedar Falls | `/services/drainage` | Route price to cost guide |
| P2 | paver driveway contractor / cost | `/paver-driveway-cedar-falls` + cost blog | Keep install vs budget distinct |
| P2 | lawn care / maintenance / fall cleanup | `/services/lawn-care`, `/services/landscape-maintenance` | Confirm scope with A1 |

Treat “near me” as signals, not thin page excuses. Do not publish near-duplicate city×service pages for the same intent.

## Timing

| Window | Deliver |
| --- | --- |
| Days 1–7 | Fresh GSC + Ahrefs baseline; snow facts confirmation; lead-test approval; CF owner decision or documented gap |
| Days 8–30 | Ship approved snow, wall service/cost, CF edits; quote-delivery QA |
| Days 31–60 | Waterloo hub + strongest patio/design cluster; planting-guide CTAs; first small location batch if evidenced |
| Days 61–90 | Commercial landscaping / drainage opportunities; approved consolidation batches; seasonal comparison |

## Coding handoff

Start from `WorkTicket/a1-property-services`. Read `AGENTS.md`. Confirm production SHA before claiming live changes.

Priority routes / data:

- `app/services/[slug]/page.tsx` + `lib/services.ts` / `lib/metadata.ts` (snow)
- `app/retaining-wall-in-cedar-falls` + `lib/legacy-landing-pages.ts`
- `lib/blog-posts-new.ts` (`retaining-wall-cost-cedar-falls`)
- `lib/project-case-studies.ts` (`hillside-retaining-wall-cedar-falls`)
- Overlap decision inputs: `app/page.tsx`, `app/[city]/page.tsx`, `app/landscaping-services-in-cedar-falls`

Release checks (as available): `lint`, `type-check`, `validate:location-data`, `validate:metadata`, `validate:sitemap`, `validate:redirects`, `link:health`, `test:phase9`, `build:deploy`.

## Related artifacts

- `docs/seo/FIRST-WORK-ORDER.md` — this week’s checklist
- `docs/seo/WEEKLY-SCORECARD.md` — measurement template
- `docs/audits/a1-remediation/FINAL-REPORT.md` — engineering audit
- `docs/audits/a1-remediation/consolidation-recommendations.md` — 189 candidates (approval gated)
