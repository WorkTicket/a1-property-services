# Content Gap Report (Phase 4)

**Purpose:** Document where local evidence or authored copy is missing so pages stay honest. Gaps are **not** filled with fabricated projects, reviews, neighborhoods, years-in-city, addresses, stats, or guarantees.

**Generator:** `listCityServiceContentGaps()` in `lib/city-service-content.ts` (build-time inventory).

## Snapshot (dynamic city×service matrix)

| Metric | Count |
| ------ | ----- |
| Dynamic city×service routes | 228 |
| Authored local city×service copy | 1 |
| Pairs with ≥1 verified gallery project | 2 |
| Rows with ≥1 gap code | 227 |

### Gap code totals

| Code | Count | Meaning |
| ---- | ----- | ------- |
| `missing_authored_city_service_copy` | 227 | No entry in `cityServicePageCopy` |
| `missing_verified_local_projects` | 226 | No `projectCaseStudies` for that city+service |
| `city_marked_without_verified_projects` | 209 | Market registry `hasVerifiedLocalProjects=false` |
| `exploratory_market` | 95 | City `verificationStatus=investigate` |

## What already has evidence

| Path | Provenance | Verified projects |
| ---- | ---------- | ----------------- |
| `/cedar-falls/lawn-care` | `authored_local` | Yes (linked in evidence section) |
| `/cedar-falls/landscape-installation` | `templated_interpolation` | Yes (linked; still lacks authored essay) |

All verified gallery case studies currently resolve to **Cedar Falls** only.

## Recommended inputs from A1 (priority order)

### P0 — Core markets (Cedar Falls, Waterloo) KEEP/IMPROVE pages

For each IMPROVE city×service URL A1 wants to keep ranking:

1. **Verified project** — photo(s), service slug, city slug, short factual caption (year optional if known). Add to `projectCaseStudies` with `citySlug` + `serviceSlug`.
2. **Optional authored override** — 2–3 paragraphs that are true for that city×service (site conditions, how routes/work actually run). Use `cityServicePageCopy` — do **not** paste the same paragraph with a different city name.
3. **Availability confirmation** — especially Waterloo: confirm which services are routinely scheduled vs case-by-case.

Do **not** invent neighborhoods (e.g. College Hill) for Waterloo or secondary towns unless A1 confirms they apply.

### P1 — Secondary Black Hawk hubs (Hudson, Evansdale, La Porte City, Elk Run Heights, Dunkerton)

- Confirm hub FAQs / “years / referrals” claims in `lib/cities.ts` uniqueContent against real history.
- Prefer **one strong city hub** + `/services/{slug}` over inventing 19 unique city×service essays.
- If a specific city×service wins traffic, supply one project or one authored block — otherwise leave the honest template + consider consolidation (approval).

### P2 — Exploratory markets (Waverly, Denver, Jesup, Parkersburg, Dike)

- Confirm whether A1 wants these URLs at all (see consolidation recommendations).
- Until confirmed: pages use case-by-case availability language; **do not** add fake local history.
- If kept: provide at least service-area confirmation + any real jobs before claiming local proof.

### Company-wide service hubs (`/services/{slug}`)

- Already carry process, problems, materials, and gallery-by-service where images exist.
- Remaining gap vs city pages is **intentional**: hubs are CF/Waterloo/BHC framed (Phase 3 metadata distinct). Enrich with more service-tagged gallery projects rather than city-name variants.

## City hub claim verification (manual)

Authored hub copy in `lib/cities.ts` may still contain multi-year or referral claims (e.g. Cedar Falls “over 15 years”, Jesup “over a decade”). Phase 4 did **not** silently rewrite those essays. A1 should verify or edit:

- Years serving / “for years” / decade claims per city
- Neighborhood lists on hubs
- FAQ answers that assert local tenure

Mark any unverified line for removal or soft rewrite in a follow-up (approval if positioning changes).

## Explicit non-actions

- Will not auto-generate unique paragraphs by substituting city names
- Will not invent Google reviews or star counts per city
- Will not add addresses or “serving since {year} in {city}” without A1 confirmation
