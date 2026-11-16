# Phase 3 — Metadata & Technical SEO

**Date:** 2026-11-16  
**Base:** branched from Phase 2 `cursor/phase-2-data-architecture-3916` (`92b22bc`)  
**Canonical host:** `https://a1pslandscape.com` (apex HTTPS)  
**Scope:** Titles, descriptions, H1/hierarchy signals, canonicals, robots, Open Graph, structured data, and metadata tests. **No** CONSOLIDATE/REDIRECT/NOINDEX applied. **No** mass body copy rewrites (Phase 4).

---

## Completion gate

| Criterion | Status |
| --- | --- |
| Indexable pages communicate accurate service + location intent | **Met** for location/service families via registry SEO binders |
| Titles/descriptions distinct (no `/services` ↔ `/{city}` clones) | **Met** — 0 exact duplicates in postbuild (was 18 in Phase 1) |
| Canonicals self-referencing on unique pages; HTTPS apex | **Met** — enforced in `generatePageMetadata` + postbuild |
| Robots / sitemap agree on thank-you noindex | **Met** — `/thank-you` noindex; absent from sitemap |
| Structured data factual only (no invented reviews/ratings) | **Met** — AggregateRating/Review JSON-LD fail closed in postbuild |
| Metadata tests added | **Met** — `validate:metadata` + postbuild technical SEO checks |
| Deliverable documented | **Met** — this file |

**Phase 4 not started.**

---

## Corrections made

### 1. City×service metadata (`buildCityServiceSeoFields`)

- **Stopped** reusing `serviceSeoOverrides.description` on `/cedar-falls/{slug}` (root cause of Phase 1’s 18 exact meta duplicates).
- Default **titles** now include **county** (`{Service} in {City}, {County} County, IA`) — not bare city-name substitution.
- Default **descriptions** are city + county framed, length-capped ≤160, with exploratory markets tagged “Served from Cedar Falls” (honest HQ framing; no fabricated local projects).
- **H1** bound via `bound.h1` (authored heading or `{Service} in {City}`).
- PageHero eyebrow uses county for hierarchy context.

### 2. Service hub metadata (`buildServicePageSeoFields`)

- `/services/{slug}` defaults framed as **Cedar Falls & Waterloo / Black Hawk County** company offering — intentionally different pattern from city×service.
- Curated `serviceSeoOverrides` still win when present (titles/descriptions/OG/keywords).

### 3. Landscaping hub description

- Trimmed / replaced `&` with `and` so HTML-encoded meta description stays within SERP length after entity escaping.

### 4. Canonicals / OG / Twitter

- Unchanged architecture: `generatePageMetadata` sets self-referencing canonical + OG/Twitter title/description/url/image from the same fields (apex `siteConfig.url`).
- Postbuild now **errors** if canonical is not `https://a1pslandscape.com…` or uses `www`.

### 5. Robots / sitemap

- `/thank-you` remains `noIndex: true`.
- Postbuild asserts thank-you HTML contains `noindex` and sitemap excludes `/thank-you` and `www` host.

### 6. Structured data

- No new review/rating schema.
- Postbuild fails if JSON-LD contains `AggregateRating` or `"@type":"Review"`.
- Service/city pages continue to emit Service + WebPage + BreadcrumbList (+ FAQ/HowTo when content exists); LocalBusiness remains sitewide with real NAP only.

---

## Tests added

| Command | What it catches |
| --- | --- |
| `npm run validate:metadata` | Source-level: `/services` vs `/{city}` title/description uniqueness; city present in title/desc/H1; templated titles include county; hub desc ≤160; apex `siteConfig.url` |
| `validateLocationServiceArchitecture` (via `validate:location-data`) | Also checks metadata distinctness codes `duplicate_meta_description` / `duplicate_meta_title` / missing city in title/desc/H1 |
| `postbuild:validate` (extended) | HTML: no exact `/services`↔`/{city}` meta clones; HTTPS apex canonicals; no self-serving review JSON-LD; thank-you noindex; sitemap hygiene |

Wired into `build:deploy:fast` / `build:deploy` / `build:all` **before** Next build (`validate:location-data` + `validate:metadata`).

### Verification (this branch)

| Command | Result |
| --- | --- |
| `npm run validate:location-data` | Pass (0 errors / 5 exploratory warnings) |
| `npm run validate:metadata` | Pass (0 / 0) |
| `npm run type-check` | Pass |
| `npm run build:deploy:fast` | Pass — postbuild **0 errors**, **2 warnings** (only `/404` ↔ `/_not-found` title/desc pair) |

---

## Unresolved / approval-required

| Item | Notes |
| --- | --- |
| Phase 1 **CONSOLIDATE** (189 thin city×service URLs) | Metadata improved; pages still exist. URL removal/noindex needs approval. |
| Phase 1 **NOINDEX** `/thank-you` | Already noindex in code; sitemap excludes it. No broader noindex applied. |
| Hardscape ranking URL strategy | Still CF landings for all cities (Phase 2 note only). |
| Near-duplicate **body** content across city×service families | Phase 4 content remediation — not metadata. |
| `/services/{slug}` vs `/cedar-falls/{slug}` **content** overlap | Meta now distinct; body still related — consider Phase 4/canonical strategy only with approval. |
| Exploratory out-of-county hubs | Still indexable; descriptions disclose “Served from Cedar Falls”. |
| CI Google Fonts flake | Unrelated `next/font` Inter fetch failures in LHCI (see Phase 0 CI note). |

---

## Key paths

- `/agent/repos/a1-property-services/lib/location-service-registry.ts` — `buildCityServiceSeoFields`, `buildServicePageSeoFields`
- `/agent/repos/a1-property-services/app/[city]/[service]/page.tsx`
- `/agent/repos/a1-property-services/app/services/[slug]/page.tsx`
- `/agent/repos/a1-property-services/lib/landscaping-hub-page.ts`
- `/agent/repos/a1-property-services/scripts/validate-metadata.ts`
- `/agent/repos/a1-property-services/scripts/postbuild-validate.mjs`
- `/agent/repos/a1-property-services/package.json`
- `/agent/repos/a1-property-services/docs/audits/a1-remediation/PHASE-3-TECHNICAL-SEO.md`
