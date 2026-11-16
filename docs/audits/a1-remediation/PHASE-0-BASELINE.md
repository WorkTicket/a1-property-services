# Phase 0 — Repository & Baseline Inspection

**Project:** A1 Property Services SEO remediation  
**Production (brief):** https://www.a1pslandscape.com  
**Canonical host (code/deploy):** https://a1pslandscape.com  
**Repository:** https://github.com/WorkTicket/a1-property-services  
**Inspection date:** 2026-11-16  
**Phase scope:** Discovery only — no page rewrites, SEO strategy changes, URL removals, or Phase 1+ work.

---

## 1. Repo / commit info

| Item | Value |
| --- | --- |
| Inspected base branch | `main` |
| Base commit SHA | `4b8c834219c3568dcb71d9b7fe3c8c5b66589750` |
| Base commit subject | Refresh the nav logo mark and stack the brand wordmark beside a larger header. |
| Working tree at start | Clean (`main` aligned with `origin/main`) |
| Package manager | **npm** (`package-lock.json`; README: `npm ci`) |
| Node (engines) | `>=20.9.0` (`.nvmrc` = `20`; CI uses Node **22**) |
| Node used for this baseline | `v22.23.4` / npm `10.9.9` |
| Framework | **Next.js App Router**, static export (`output: 'export'`) |
| Declared Next range | `next@^16.3.5` (resolved **16.3.5**) |
| React | `react@^19.3.0` / `react-dom@^19.3.0` |
| Styling | Tailwind CSS v3 + PostCSS |
| Language | TypeScript (`tsc --noEmit`) |
| Deploy target | Cloudflare Worker + static assets (`wrangler`, `out/`) |
| Lint | ESLint 9 + `eslint-config-next` |
| Image tooling | `sharp` + custom `scripts/*` image pipelines |
| E2E / unit test runner | **None configured** — Playwright is a dependency (Lighthouse CI / tooling) but there is **no** `test` / `e2e` script in `package.json` |

### Docs vs reality

- `README.md` / `AGENT_DEV_INSTRUCTIONS.md` still say “Next.js 14”; installed/runtime is **Next.js 16.3.5**.
- Remediation brief lists production as `www`; code, Worker, redirects README, and `siteConfig.url` enforce **apex** `https://a1pslandscape.com` (www → apex 301).

---

## 2. Architecture summary

### Stack & entry points

| Layer | Location / behavior |
| --- | --- |
| App entry | `app/layout.tsx` (sitewide metadata, JSON-LD graph, GA/Ads bootstrap) + `app/page.tsx` (home) |
| Routing | Next App Router file routes under `app/` |
| Static export | `next.config.js` → `output: 'export'`; images `unoptimized: true` |
| Edge / deploy | `worker/index.js` + `wrangler.jsonc` (`assets.directory: out`, `run_worker_first: true`) |
| Contact API | Worker `worker/api/contact.js` (email via Cloudflare Email binding) |
| Reviews API | `app/api/reviews/route.ts` (static) + Worker `worker/api/reviews.js` |
| IndexNow | Worker `worker/api/reindex.js` + `scripts/submit-indexnow.mjs` after deploy |
| Local serve | `npm start` → `npx serve out` (`serve.json` cache headers) |

### Route groups (high level)

| Pattern | Generation | Source of truth |
| --- | --- | --- |
| Static hubs (`/`, `/about`, `/contact`, `/services`, `/gallery`, `/faqs`, `/blog`, `/learn`, `/resources`, legal, thank-you, site-map) | Individually authored `app/.../page.tsx` | Page + shared components |
| Ranking landings (5) | Individually authored routes | `lib/landscaping-hub-page.ts`, `lib/legacy-landing-pages.ts` |
| `/{city}` | `generateStaticParams` over `cities[]` | `lib/cities.ts` (fully authored per city) |
| `/{city}/{service}` | Cartesian `cities × allServices` minus legacy-mapped services | Templates + `lib/services.ts` (+ rare copy override) |
| `/services/[slug]` | `allServices` minus legacy-mapped | `lib/services.ts` + `serviceSeoOverrides` |
| `/blog/[slug]`, `/learn/[slug]`, `/gallery/[slug]` | Params from content arrays | `lib/blog.ts`, `lib/learn.ts`, `lib/project-case-studies.ts` |

### Build-time page count (this run)

`next build` reported **424** routes / **424** static pages generated; postbuild HTML validation checked **421** pages; sitemap contained **418** `<loc>` URLs. Ranking landings and programmatic city×service pages are included in the export.

### Nav, CTAs, forms, gallery, FAQ, analytics

| Concern | Implementation |
| --- | --- |
| Nav | `components/layout/Navbar.tsx` + `NavbarMegaMenu.tsx` — service groups, ranking landings, tracked `tel:`, quote CTA |
| Footer | `components/layout/Footer.tsx` — company / ranking services / guides / contact / site-map |
| Mobile sticky CTA | `components/layout/StickyCtaBar.tsx` |
| Quote / contact forms | `components/ui/QuoteForm.tsx` (RHF + Zod) → Worker `/api/contact`; contact wrapper `ContactQuoteForm.tsx` |
| Phone CTAs | Navbar, sticky bar, heroes, banners, city/service pages; `TrackPhoneLink` / `data-track-phone` |
| Gallery | `app/gallery` + case studies; filter/grid + project modal components |
| FAQ | `app/faqs` + per-city / per-service FAQ blocks + `FaqAccordion` |
| Analytics | GA4 + Google Ads via `lib/google-tags.ts` in `layout.tsx` head; Consent Mode + cookie banner; deferred tracking in `ClientRuntime`. `GoogleAnalytics.tsx` is a null stub; `ConsentAwareAnalytics.tsx` is unused. |
| Internal linking | `lib/internal-linking.ts` + `RelatedContent` sections; HTML site map from `lib/site-urls.ts` |

### Deploy / CI

| Path | Role |
| --- | --- |
| `.github/workflows/deploy.yml` | On `main`: `npm ci` → `build:deploy:fast` → Wrangler deploy → optional `cf:sync-redirects` (`continue-on-error`) |
| `.github/workflows/performance.yml` | On PR to `main`: `build:deploy:fast` → serve `out` → Lighthouse CI |
| `npm run build:deploy:fast` | `generate:redirects` → `next build` → `rocket:optimize` → `build:feed` → `postbuild:validate` → `validate:redirects` |
| `npm run deploy` | Full `build:deploy` then Wrangler + IndexNow |
| Env example | `.env.local.example` (GA, Ads, Maps, verification, IndexNow, Places) |
| Checked-in prod public IDs | `.env.production` contains `NEXT_PUBLIC_GA_ID` / `NEXT_PUBLIC_GOOGLE_ADS_ID` |

### Redirects / migration

- Source map: `lib/migration-redirects.mjs`
- Generated artifact: `public/_redirects` via `scripts/generate-redirects.mjs`
- Worker applies migration + host/trailing-slash/`.html`/WP sitemap alias redirects
- Ops notes: `redirects/README.md` (apex canonical; CF managed AI robots must stay Off)

---

## 3. How location / service pages are generated

### Verdict: **hybrid**

| Layer | Model |
| --- | --- |
| City hubs `/{city}` | **Structured data → one template** — each of **12** cities is fully authored in `lib/cities.ts`; rendered by `app/[city]/page.tsx` |
| City×service `/{city}/{service}` | **Programmatic hybrid** — route params from `cities × allServices` (skip 4 legacy services) → **228** pages; almost all body copy is shared service content + string interpolation. **Only 1** authored pair override: `cedar-falls/lawn-care` via `getCityServicePageCopy` |
| Generic services `/services/[slug]` | **Structured data → one template** — **19** dynamic services (23 total minus 4 legacy); Cedar Falls–framed metadata/copy; schema `areaServed` from `lib/service-area.ts` (CF / Waterloo / Black Hawk only) |
| Ranking landings (5 paths) | **Individually authored** static App Router pages + content modules |

### Counts (verified against modules + build)

| Entity | Count |
| --- | --- |
| Cities | 12 |
| Services in `allServices` | 23 (`services` + `hardscapeServices`) |
| Legacy-mapped services (no dynamic city×service or `/services/[slug]`) | 4: `retaining-walls`, `paver-patio`, `paver-driveway`, `ponds-water-features` |
| Dynamic services | 19 |
| City hubs | 12 |
| City×service pages | 228 (12 × 19) |
| `/services/*` pages | 19 |
| Ranking / legacy landings | 5 |

**Cities (slug → county):**  
cedar-falls, waterloo, hudson, evansdale, la-porte-city, elk-run-heights, dunkerton → Black Hawk; waverly, denver → Bremer; jesup → Buchanan; parkersburg → Butler; dike → Grundy.

### Data flow

```
lib/cities.ts  ──►  app/[city]/page.tsx
               └──►  app/[city]/[service]/page.tsx  (city name/county/faqs + rare copy)

lib/services.ts ──►  app/services/[slug]/page.tsx
                └──►  app/[city]/[service]/page.tsx  (service body, FAQs, process)
                └──►  href helpers / sitemap filters (legacyLandingPageHrefs)

lib/legacy-landing-pages.ts ──► static hardscape ranking routes
lib/landscaping-hub-page.ts ──► /landscaping-services-in-cedar-falls
lib/service-area.ts         ──► primaryAreaServedSchema on /services/[slug] JSON-LD
lib/site-urls.ts            ──► sitemap.xml + HTML /site-map (same URL math)
lib/metadata.ts             ──► generatePageMetadata, siteConfig, serviceSeoOverrides, JSON-LD helpers
```

1. Build-time `generateStaticParams` enumerates paths from `cities` / `allServices` / filters.
2. Per path, page resolves records (`getCityBySlug`, `getServiceBySlug`) or `notFound()`.
3. `generatePageMetadata` emits title, description, canonical (`siteConfig.url + path`), OG/Twitter.
4. Template composes sections; city/service strings fill boilerplate; optional copy maps override intros.
5. JSON-LD graphs attach location claims (city page = that city+county; `/services/[slug]` = CF/Waterloo/BHC; city×service = that city+county).
6. Href policy: `getCityServicePageHref` / `getServicePageHref` rewrite the four hardscape services to **Cedar Falls ranking URLs** for every city — those `/{city}/{legacy-service}` paths are not generated (redirects cover old URLs).

### Ranking landings

| Path | Content module |
| --- | --- |
| `/landscaping-services-in-cedar-falls` | `lib/landscaping-hub-page.ts` |
| `/retaining-wall-in-cedar-falls` | `lib/legacy-landing-pages.ts` |
| `/paver-patio-installation` | same |
| `/paver-driveway-cedar-falls` | same |
| `/cedar-falls-water-features` | same |

Shared renderer: `components/sections/LegacyServiceLanding.tsx` (hub uses `LandscapingHubLanding`).

---

## 4. SEO implementation summary

| Concern | Implementation |
| --- | --- |
| Sitemap | `app/sitemap.ts` ← `getSitemapUrls()` / `getAllSiteUrls()` in `lib/site-urls.ts`; priorities tuned (home 1.0, ranking 0.95, CF/Waterloo hubs 0.9, programmatic 0.6, etc.) |
| Robots | `app/robots.ts` (static) **and** Worker-served `robots.txt` (must stay in sync); AI crawler allow-list; disallow `/api/`, `/thank-you`, `/?s=` |
| Canonicals | `generatePageMetadata` → `alternates.canonical`; Worker enforces apex HTTPS, trailing slash, `.html` aliases |
| Metadata / OG | Centralized in `lib/metadata.ts`; per-route `generateMetadata` |
| Structured data | Sitewide Website + Organization + LocalBusiness in `layout.tsx`; per-page WebPage / Breadcrumb / FAQ / HowTo / Service as applicable. Self-serving AggregateRating helpers marked do-not-emit |
| Internal links | `lib/internal-linking.ts`, RelatedContent, HTML site map, nav/footer ranking links |
| Ranking consolidation | Four hardscape services canonical to legacy landings; `/services/*` and city×service duplicates 301 via migration redirects |
| IndexNow | Key file written at build when `INDEXNOW_KEY` set; post-deploy submit + Worker reindex API |
| Validation scripts | `postbuild:validate`, `validate:redirects`, `link:health`, `audit:ranking`, `audit:migration`, Lighthouse scripts |

This baseline run’s sitemap export contained **418** URLs.

---

## 5. Validation commands & results

Environment: clean checkout of `4b8c834…`, Node `v22.23.4`, npm `10.9.9`. Commands run on branch `cursor/phase-0-baseline-3916` after `npm ci` (no application source changes for these runs).

| Command | Purpose | Result |
| --- | --- | --- |
| `npm ci` | Lockfile install | **Pass** (exit 0). 470 packages. npm reported 16 advisories (8 moderate / 7 high / 1 critical) — not fixed in Phase 0. |
| `npm run lint` | ESLint | **Pass** (exit 0). **0 errors, 4 warnings** — `@next/next/no-img-element` in `app/page.tsx`, `HomeServices.tsx`, `BlogList.tsx`, `LogoMark.tsx`. |
| `npm run type-check` | `tsc --noEmit` | **Pass** (exit 0). |
| `npm run build:deploy:fast` | CI/production fast deploy build | **Pass** (exit 0). Redirects written (79); Next 16.3.5 build OK; 424 pages; rocket-optimize 421 HTML; RSS 100 posts; postbuild **0 errors / 21 warnings**; redirect validation passed. |
| `npm run audit:ranking` | Ranking landing HTML SEO checks | **Pass** (exit 0). **35 passed, 0 failed**. |
| `npm run audit:migration` | Migration readiness | **Pass** (exit 0). **0 errors / 56 warnings** (legacy city/service → CF ranking redirects flagged as intentional). |
| Unit / integration tests | N/A | **Not run** — no `test` script or Jest/Vitest suite in `package.json`. |
| Playwright e2e suite | N/A | **Not run** — Playwright present as dependency; no project e2e script. |
| `npm run link:health` | Live/internal link crawl | **Not run** in Phase 0 (network-heavy; not part of `build:deploy:fast`). Available for Phase 1+. |
| `npm run audit:lighthouse` / PR LHCI | Performance | **Not run** here (separate PR workflow; needs served `out` + LHCI). |
| `npm audit fix` | Dependency remediation | **Not applied** (out of Phase 0 scope). |

### Notable `postbuild:validate` warnings (21)

- `/landscaping-services-in-cedar-falls` meta description too long (162 chars).
- Duplicate title/description on `/404` and `/_not-found` (expected pair).
- **17** duplicate meta descriptions pairing `/cedar-falls/{service}` with `/services/{service}` for non-ranking services (commercial-landscaping, drainage, excavation, grading, hydroseeding, landscape-design, landscape-installation, landscape-maintenance, mulching, outdoor-living, preservation-restoration, residential-landscaping, rock-landscaping, shrub-installation, snow-removal, sod-installation, tree-planting, tree-service — validator listed these pairs).

Build also confirmed GA4 `G-1Z3THZSWP8` and Ads `AW-16919310135` present in built HTML.

---

## 6. Known defects / risks / unresolved questions

### Defects & engineering risks (observed, not fixed)

1. **Thin programmatic city×service corpus** — 227/228 pages lack unique authored body; duplicate-content / doorway risk outside core CF pages.
2. **Hardscape location consolidation** — From every city hub, walls/patios/driveways/water features link to **Cedar Falls** ranking URLs; no local hardscape landing per city (by design today; Phase 1 must classify KEEP vs CONSOLIDATE impact).
3. **Service-area schema vs city list** — `lib/service-area.ts` is CF + Waterloo + Black Hawk only, while 5 city hubs sit in Bremer / Buchanan / Butler / Grundy.
4. **Shared trust copy** on city templates hardcodes Cedar Falls / Waterloo / Black Hawk even on outlying cities.
5. **Duplicate meta descriptions** between many `/cedar-falls/{service}` and `/services/{service}` pages (validator warnings).
6. **Dual robots authors** — Next `app/robots.ts` vs Worker inline robots; drift risk.
7. **Orphan analytics components** — stub `GoogleAnalytics.tsx`; unused `ConsentAwareAnalytics.tsx`.
8. **Docs drift** — README/AGENT_DEV still say Next 14; workflow title says “Cloudflare Pages” while deploy is Worker+assets.
9. **`cf:sync-redirects` continue-on-error** — redirect drift can ship unnoticed.
10. **Preview host** — Worker returns 410 for `preview.a1pslandscape.com`; `audit:lighthouse:preview` may be stale.
11. **npm audit** — 16 vulnerabilities reported after `npm ci`; not triaged in Phase 0.
12. **ESLint `<img>` warnings** (4) — intentional or tech-debt; not failing CI lint today.

### Unresolved questions (for Phase 1+ / approval gates)

1. Should production brief continue to cite **www** while engineering enforces **apex**, or should brief/GSC properties be aligned explicitly?
2. Which out-of-county city hubs (Waverly, Denver, Jesup, Parkersburg, Dike) are intentional growth targets vs candidates for consolidation/noindex? (Approval required for mass removals.)
3. Should non-CF hardscape demand get local URLs, or remain permanently redirected to CF ranking landings?
4. Is the 228-page city×service grid the long-term model, or should Phase 2 shrink generation to cities/services with real unique evidence?
5. Are live Search Console / Bing / Ahrefs properties attached to apex, www, or both?
6. Should Phase 9 add a real unit/e2e suite, or extend existing `postbuild:validate` / Playwright-based LHCI only?

---

## 7. Phase 0 completion gate

| Gate criteria | Status |
| --- | --- |
| Repository access verified (branch, SHA, tree, tooling) | **Met** |
| Architecture inspected (routes, data, SEO, nav, forms, deploy) | **Met** |
| Clear explanation of location/service page generation | **Met** — hybrid: authored city records + programmatic city×service templates + authored ranking landings |
| Existing validation run with real scripts; results recorded | **Met** — install, lint, type-check, `build:deploy:fast`, ranking + migration audits |
| Deliverable committed at `docs/audits/a1-remediation/PHASE-0-BASELINE.md` | **Met** (this file) |

**Phase 0 complete. Do not start Phase 1 until this baseline is accepted.**

---

## Key absolute paths

- `/agent/repos/a1-property-services/docs/audits/a1-remediation/PHASE-0-BASELINE.md`
- `/agent/repos/a1-property-services/app/[city]/page.tsx`
- `/agent/repos/a1-property-services/app/[city]/[service]/page.tsx`
- `/agent/repos/a1-property-services/app/services/[slug]/page.tsx`
- `/agent/repos/a1-property-services/lib/cities.ts`
- `/agent/repos/a1-property-services/lib/services.ts`
- `/agent/repos/a1-property-services/lib/legacy-landing-pages.ts`
- `/agent/repos/a1-property-services/lib/landscaping-hub-page.ts`
- `/agent/repos/a1-property-services/lib/service-area.ts`
- `/agent/repos/a1-property-services/lib/site-urls.ts`
- `/agent/repos/a1-property-services/lib/metadata.ts`
- `/agent/repos/a1-property-services/lib/internal-linking.ts`
- `/agent/repos/a1-property-services/app/sitemap.ts`
- `/agent/repos/a1-property-services/app/robots.ts`
- `/agent/repos/a1-property-services/next.config.js`
- `/agent/repos/a1-property-services/wrangler.jsonc`
- `/agent/repos/a1-property-services/worker/index.js`
- `/agent/repos/a1-property-services/package.json`
