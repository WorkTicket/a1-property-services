# Phase 1 — SEO URL Inventory & Classification

**Date:** 2026-11-16  
**Base:** branched from Phase 0 `cursor/phase-0-baseline-3916` (`9da9a90`)  
**Live host:** www → apex `https://a1pslandscape.com`  
**Scope:** Inventory + mismatch/dupe detection + recommendations only. No URL/content changes applied.

## Completion gate
| Criterion | Status |
| --- | --- |
| Live sitemap/robots retrieved | **Met** (browser for sitemap; curl for robots) |
| Live vs source route comparison | **Met** — **exact match 418** |
| Full inventory csv/json | **Met** |
| Location mismatch report | **Met** |
| Duplicate content report | **Met** |
| Classifications + consolidation recs (not applied) | **Met** |

## URL counts vs historical ~418
| Source | Count |
| --- | ---: |
| Phase 0 historical sitemap (build) | 418 |
| **Live production sitemap (browser)** | **418** |
| Current source `out/sitemap.xml` | 418 |
| Inventory rows (sitemap + thank-you) | 419 |
| Live − source | **0** |
| Source − live | **0** |

**Conclusion:** The historical ~418 figure is still accurate for live production as of this audit. No sitemap drift detected between live and current source.

## Live retrieval notes
- Browser spot-check (2026-11-16): `/`, `/cedar-falls`, `/waterloo/lawn-care`, and `www` homepage all loaded; www→apex confirmed. See `evidence/live-page-sample.txt`.
- `https://www.a1pslandscape.com/robots.txt` → 301/redirect → apex robots (200).
- `https://a1pslandscape.com/robots.txt` → 200; Sitemap: `https://a1pslandscape.com/sitemap.xml`; disallow `/api/`, `/thank-you`, `/?s=` + AI allow-list.
- `sitemap.xml` via curl → **Cloudflare JS challenge (403)**. Retrieved successfully with a real browser; www sitemap redirects to apex; **418** `<loc>` entries.
- Production HTML via curl also challenged; inventory fields parsed from `out/` HTML produced by the same source tree that matches the live sitemap URL set.

## Page type distribution
| Page type | Count |
| --- | ---: |
| city_service | 228 |
| blog_post | 99 |
| gallery_case_study | 26 |
| service | 19 |
| learn_article | 17 |
| city_hub | 12 |
| ranking_landing | 5 |
| legal | 2 |
| home | 1 |
| about | 1 |
| blog_hub | 1 |
| contact | 1 |
| faqs | 1 |
| gallery_hub | 1 |
| learn_hub | 1 |
| resources | 1 |
| services_hub | 1 |
| sitemap_html | 1 |
| thank_you | 1 |

## Recommendation distribution
| Recommendation | Count | Notes |
| --- | ---: | --- |
| KEEP | 160 | Retain URL |
| IMPROVE | 63 | Fix content/metadata/linking in place |
| INVESTIGATE | 6 | Needs human/demand confirmation |
| CONSOLIDATE | 189 | Approval required — not applied |
| REDIRECT | 0 | Approval required — not applied |
| NOINDEX | 1 | Approval required — not applied |

## Key mismatch findings
- Pages with primary-location findings: **11**
- `hardscape_links_to_cedar_falls_ranking_url`: **44**
- `trust_copy_hardcodes_cf_bhc`: **11**
- `trust_copy_hardcodes_cf_waterloo_bhc`: **11**
- Dominant structural issue: non–Cedar Falls city surfaces promote hardscape via **CF ranking URLs**.
- Out-of-county hubs inherit CF/Waterloo/BHC trust copy.

## Key duplicate findings
- Near-duplicate city×service families: **19** services (normalized fingerprint shared across most cities).
- Exact `/services/{slug}` ↔ `/cedar-falls/{slug}` meta description duplicates: **18**.
- Aligns with Phase 0: 227/228 city×service pages are templated interpolations.

## Deliverables
| File | Role |
| --- | --- |
| `PHASE-1-SEO-INVENTORY.md` | This summary |
| `url-inventory.csv` | Tabular inventory |
| `url-inventory.json` | Full inventory + metadata |
| `location-mismatch-report.md` | Primary location ref issues |
| `duplicate-content-report.md` | Near-dupe evidence |
| `consolidation-recommendations.md` | Approval-gated proposals |
| `evidence/live-sitemap.xml` | Browser-retrieved production sitemap |
| `evidence/live-robots.txt` | Production robots (apex) |

## Method notes
- Classifications are recommendations only; CONSOLIDATE / REDIRECT / NOINDEX were **not** applied.
- Local evidence labels are observational (`templated_interpolation`, `authored_city_copy`, etc.) — no fabricated projects/reviews.
- Near-duplicate detection normalizes city/county/number tokens before fingerprinting.

## Phase 2 not started
Data-architecture fixes are out of scope for Phase 1.
