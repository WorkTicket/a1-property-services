# Spring hardscape work order

**Date opened:** 2026-11-24  
**Owner:** Kinexis / A1 ops  
**Goal:** Position A1 for spring booking around retaining walls, paver patios, and paver driveways. Ship UX fixes (gallery clip + static map) in the same release.

## Shipped in this pass

### UX (included in deploy)
- Homepage before/after gallery: viewport load, no fixed-height clip (`LazyProjectPreviewGrid`)
- Static location map (no click-to-load iframe) + `location-map.webp`

### Homepage / nav
- Hardscape-first service tiles (walls → patio → driveway, then install/lawn)
- Hero + FAQ spring booking copy
- Gallery preview mix: `wall-2`, `patio-ba-4`, `driveway-ba-2` (3 columns)
- Mobile popular + footer ranking links: hardscape first

### Ranking landings + hub
- Spring schedule sections + Waterloo densification on:
  - `/retaining-wall-in-cedar-falls`
  - `/paver-patio-installation`
  - `/paver-driveway-cedar-falls`
- CF hub: spring CTA, driveway recent project tile
- Waterloo hub: hardscape FAQ + links to ranking landings
- `paver-driveway` `relatedBlogSlug` → `paver-driveway-cost-cedar-falls`

### Meta
- Home description tilted to walls / patios / driveways
- Brand keywords ordered ahead of lawn

### New posts
| Slug | Title |
| --- | --- |
| `/blog/spring-retaining-wall-planning-cedar-falls` | Spring Retaining Wall Planning in Cedar Falls |
| `/blog/spring-paver-patio-driveway-planning-cedar-falls` | Spring Paver Patio and Driveway Planning in Cedar Falls |

Cross-links from landings’ resource links + cost/install posts.

## Post-deploy checks
1. Record Worker version below after `npm run deploy`
2. Smoke: `/`, three landings, two new posts, static map, gallery not clipped
3. IndexNow (runs with deploy) + optional GSC URL Inspection on new posts
4. Weekly scorecard: brand position, retaining wall / patio / driveway queries, CTR

## Production Worker version

- **Worker Version:** `df98f02b-bd77-4408-b57b-b2e6e339f5fe`
- **Deploy date:** 2026-11-24 (America/Chicago)

## Weekly watch (GSC)
- Brand: `a1 property services` / `a1 landscaping`
- Hardscape: retaining wall / patio / driveway + Cedar Falls / Waterloo
- Do not expand thin city×service URLs without page×query proof
