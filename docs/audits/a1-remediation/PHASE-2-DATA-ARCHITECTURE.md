# Phase 2 — Location / Service Data Architecture

**Date:** 2026-11-16  
**Base:** branched from Phase 1 `cursor/phase-1-seo-inventory-3916` (`e8fbbc6`)  
**Canonical host:** https://a1pslandscape.com  
**Scope:** Fix the generation source of truth and add automatic detection of incorrect location/service relationships. **No** mass consolidations, redirects, noindex, URL deletions, or mass copy rewrites.

---

## Completion gate

| Criterion | Status |
| --- | --- |
| Every service/location page reliably associated with intended service + location | **Met** — registry identity helpers + metadata binder + postbuild route↔title/H1/canonical checks |
| Incorrect relationships detectable automatically | **Met** — `npm run validate:location-data` + extended `postbuild:validate` |
| Shared vs local content separated | **Met** — `SHARED_COMPANY_FACTS` / `getCityTrustPoints` + content provenance |
| No fabricated local evidence | **Met** — projects require `citySlug`; cities without verified projects flagged; exploratory markets warned |
| Architecture documented | **Met** — this file |

**Phase 3 not started.**

---

## 1. Existing architecture (before Phase 2)

| Store | Role | Gap |
| --- | --- | --- |
| `lib/cities.ts` | Authored city hubs | No market verification tier; no shared vs local trust policy |
| `lib/services.ts` | Services + ranking consolidation hrefs | No typed availability matrix beyond legacy skip |
| `lib/service-area.ts` | Primary schema CF/Waterloo/BHC | Disconnected from city market tiers |
| `lib/project-case-studies.ts` | Gallery case studies | Had `serviceSlug` only — city implied by slug text |
| `lib/internal-linking.ts` | Related content graphs | Assumed all cities equally valid for linking |
| `app/[city]/page.tsx` | City hub template | **Hardcoded** CF/BHC trust points on every city (Phase 1 leakage) |
| `app/[city]/[service]/page.tsx` | Programmatic city×service | Metadata hand-rolled; provenance not declared |
| `scripts/postbuild-validate.mjs` | HTML SEO checks | No route↔location association checks |

Generation model (unchanged): hybrid authored city records + cartesian city×service templates + authored ranking landings. Phase 2 does **not** shrink the URL set (approval required per Phase 1 CONSOLIDATE list).

---

## 2. Model changes (extend, don’t replace)

### New: `lib/location-service-registry.ts`

Central overlay SoT that **imports** existing cities/services/projects rather than forking them.

| Export | Purpose |
| --- | --- |
| `CITY_MARKET_REGISTRY` | Per-city `marketTier` (`primary` / `secondary` / `exploratory`), `verificationStatus` (`confirmed` / `served` / `investigate`), county mirror, `hasVerifiedLocalProjects` |
| `SHARED_COMPANY_FACTS` | HQ / license facts reusable sitewide without claiming wrong local markets |
| `getCityTrustPoints(city)` | City-aware trust blurbs (HQ stays Cedar Falls; reputation/soil line uses **page city + county**) |
| `getServiceAvailability(city, service)` | `available` \| `ranking_consolidated` \| `unavailable` |
| `getCityServiceContentProvenance` | `authored_local` \| `templated_interpolation` |
| `buildCityServiceSeoFields` | Binds title/description/path to the route’s city+service |
| `identifyPath` | Route → page identity (city/service/ranking) |
| `resolveProjectCitySlug` / `projectsForCity` | Project ↔ city association |
| `getRankingConsolidationNote` | Honest note when hardscape href stays on CF ranking URL (no URL change) |
| `validateLocationServiceArchitecture` | Source-level error/warning list for CI |

### Extended: `ProjectCaseStudy`

- Added required `citySlug: string`.
- All current case studies set to `cedar-falls` (matches verified project locations; no new cities invented).

### Template wiring (leakage prevention, not mass rewrite)

- `app/[city]/page.tsx` uses `getCityTrustPoints(city)` instead of static CF/BHC copy.
- Non-CF specialty hardscape cards show a short note that the detailed landing remains the CF ranking URL (hrefs unchanged — approval required to change URL strategy).
- `app/[city]/[service]/page.tsx` `generateMetadata` uses `buildCityServiceSeoFields`.

---

## 3. Validation rules

### Source (`npm run validate:location-data`)

| Code | Severity | Rule |
| --- | --- | --- |
| `missing_market_registry` / `orphan_market_registry` | error | Every `cities[]` slug ↔ registry row |
| `county_mismatch` | error | Registry county equals `City.county` |
| `duplicate_service_slug` | error | Unique service slugs |
| `legacy_unknown_service` | error | Ranking map keys ∈ `allServices` |
| `authored_copy_on_consolidated_service` | error | No authored city×service copy for ranking-consolidated services |
| `authored_copy_missing_city` | error | Authored overrides must mention the city name |
| `project_missing_city` / `project_unknown_city` / `project_unknown_service` | error | Projects resolve to known city + service |
| `project_on_unverified_city` | error | No projects on cities with `hasVerifiedLocalProjects=false` |
| `schema_city_missing` | error | `primaryAreaServedSchema` city names exist in `cities[]` |
| `exploratory_market` | warning | Investigate-tier cities still published — don’t treat as core market in shared copy |

### Post-build HTML (`postbuild:validate`)

For every city hub and city×service page in `out/`:

1. `<title>` includes intended city name  
2. `<h1>` includes intended city name  
3. Meta description includes intended city (enforced for non–Cedar Falls)  
4. Canonical path matches route  
5. Non-CF city hubs must **not** contain the old shared strings:
   - `Based in Cedar Falls, Iowa. We know Black Hawk County soil`
   - `reliable service in Cedar Falls, Waterloo, and Black Hawk County`

### Wire-up

| Script | Includes location validation |
| --- | --- |
| `validate:location-data` | Source registry |
| `build:deploy:fast` / `build:deploy` / `build:all` | Runs `validate:location-data` **before** build; `postbuild:validate` after |

---

## 4. How incorrect data / location leakage is prevented

```
CITY_MARKET_REGISTRY + cities[] + services[] + projects
        │
        ▼
validate:location-data  ──fails build on errors──► CI / deploy scripts
        │
        ▼
Next generateStaticParams + page templates
  • trust points from getCityTrustPoints(city)
  • metadata from buildCityServiceSeoFields
  • ranking consolidation still via getCityServicePageHref (URLs unchanged)
        │
        ▼
out/*.html
        │
        ▼
postbuild:validate location association checks ──fails on title/H1/canonical/trust leaks
```

**What this stops regenerating**

- Wrong-county “primary local proof” trust blurbs on non-CF hubs  
- Metadata for city×service routes that omit the route’s city (non-CF)  
- Projects claiming a city that the registry marks as having no verified local projects  
- Registry/city/service slug drift  

**What this does *not* do (approval required — see Phase 1)**

- Remove or noindex the 189 CONSOLIDATE city×service URLs  
- Create Waterloo-specific hardscape ranking URLs  
- Change apex vs www strategy  
- Fabricate unique local paragraphs for thin templated pages (Phase 4)

---

## 5. Shared vs evidence-based local content

| Layer | Source | Allowed claims |
| --- | --- | --- |
| Shared company | `SHARED_COMPANY_FACTS`, NAP in `siteConfig` | HQ in Cedar Falls; licensed Iowa; phone |
| Authored local | `cities[]` hub fields; `getCityServicePageCopy`; ranking landings; projects with `citySlug` | City-specific narrative only where authored/verified |
| Templated interpolation | Default city×service body | Service description + city/county name substitution — **not** project evidence |
| Ranking consolidation | `legacyLandingPageHrefs` | Hardscape detail pages remain CF URLs; non-CF hubs may link there with an explicit note |

Exploratory markets (`waverly`, `denver`, `jesup`, `parkersburg`, `dike`) emit **warnings** on every validation run so they are not silently treated as confirmed core markets.

---

## 6. Validation results (this branch)

| Command | Result |
| --- | --- |
| `npm run validate:location-data` | Pass — **0 errors**, 5 exploratory warnings |
| `npm run type-check` | Pass |
| `npm run build:deploy:fast` | Pass — postbuild **0 errors** (incl. new location checks), 21 prior warnings |

---

## 7. Risks & approval-needed items

| Item | Risk | Action |
| --- | --- | --- |
| Thin city×service grid still ships | Duplicate-content / doorway risk | Phase 1 CONSOLIDATE list — **approval** before URL removals/noindex |
| Hardscape → CF ranking URLs | Intentional consolidation; UX mismatch on non-CF hubs | Mitigated with honest note; **approval** to change URL strategy |
| Exploratory out-of-county hubs | May overstate market | Warnings only; INVESTIGATE in Phase 1 |
| CF `/services/{slug}` ↔ `/cedar-falls/{slug}` meta overlap | Cannibalization | Phase 3 metadata work |
| `npx tsx` for validate script | Needs network first run in fresh CI | Acceptable; consider pinning `tsx` as devDependency later |

---

## 8. Key paths

- `/agent/repos/a1-property-services/lib/location-service-registry.ts`
- `/agent/repos/a1-property-services/lib/project-case-studies.ts` (`citySlug`)
- `/agent/repos/a1-property-services/app/[city]/page.tsx`
- `/agent/repos/a1-property-services/app/[city]/[service]/page.tsx`
- `/agent/repos/a1-property-services/scripts/validate-location-service-data.ts`
- `/agent/repos/a1-property-services/scripts/postbuild-validate.mjs`
- `/agent/repos/a1-property-services/package.json`
- `/agent/repos/a1-property-services/docs/audits/a1-remediation/PHASE-2-DATA-ARCHITECTURE.md`
