# Consolidation batch 0 — no redirects applied

**Date:** 2026-11-22  
**Status:** Documentation only. **Zero** `301` / `noindex` / sitemap removals shipped in the organic keyword implementation pass.

## Source

- Audit inventory: [docs/audits/a1-remediation/url-inventory.csv](../audits/a1-remediation/url-inventory.csv)
- Recommendations: [docs/audits/a1-remediation/consolidation-recommendations.md](../audits/a1-remediation/consolidation-recommendations.md)
- Final report: [docs/audits/a1-remediation/FINAL-REPORT.md](../audits/a1-remediation/FINAL-REPORT.md) (189 CONSOLIDATE candidates)

## Guardrails

1. Join each candidate to live sitemap + fresh GSC clicks/impressions + internal links + project evidence before proposing a destination.
2. Protect core service pages, CF/Waterloo hubs, ranking hardscape landings, and cost guides.
3. A 301 is allowed only when the replacement satisfies the same search intent.
4. Each proposed batch must list: source URL, outcome, destination, reason, traffic/backlink evidence, sitemap/link effects, reversal plan.
5. Publish only after owner approval, in small scoped batches.

## Template for batch 1+

| Source URL | Proposed action | Destination | GSC 28d clicks | GSC 28d impr | Reason | Reversal |
| --- | --- | --- | ---: | ---: | --- | --- |
|  | keep / improve / 301 / noindex |  |  |  |  |  |

## Related open decisions (not consolidations)

| Topic | Status |
| --- | --- |
| CF landscaping triad (`/`, `/cedar-falls`, hub) | Provisional ownership differentiated by content; no redirects |
| `/services/snow-removal` vs city snow URLs | City pages secondary via authored copy; no redirects |
| Waterloo snow distinct owner | Conditional; keep until GSC demand + local detail review |
