# Pre-deploy gate — A1 remediation release

**Status:** Release-readiness verification only  
**Authority:** User override 2026-11-16 — **STOP DEPLOY**. No further PR merges. No `wrangler deploy` / `npm run deploy`.  
**Gate authoring tip (this doc):** `1ed3fa314599d6d185f3b80896821b1a4d971d0b` (`cursor/phase-10-final-handoff-3916` / PR #12 tip)  
**Production branch tip at assessment:** `caa867327b655c9ebb7a54eb927aa99d13158242` (`main`, merge of PR #7 / Phase 5)  
**Assessment window:** 2026-11-16T22:40Z–23:00Z (approx.)

---

## 1. PR stack

Reviewed in order. **No merges performed during this gate.**

| PR | Title / phase | State | Base → head | Mergeable | Notes |
| -- | ------------- | ----- | ----------- | --------- | ----- |
| **#1** | Phase 0 baseline | **MERGED** 22:42:42Z | `main` ← `cursor/phase-0-baseline-3916` | — | Auto-deploy run **failed** (missing CF API token) |
| **#2** | Phase 1 SEO inventory | **MERGED** 22:42:55Z | `main` ← `cursor/phase-1-seo-inventory-3916` | — | Auto-deploy run **failed** |
| **#3** | — | **Does not exist** | — | — | Number gap; stack skips #3 |
| **#4** | Phase 2 data architecture | **MERGED** 22:43:06Z | `main` ← `cursor/phase-2-data-architecture-3916` | — | Auto-deploy run **failed** |
| **#5** | Phase 3 technical SEO | **MERGED** 22:43:17Z | `main` ← `cursor/phase-3-technical-seo-3916` | — | Deploy run was **queued** at gate time |
| **#6** | Phase 4 content remediation | **MERGED** 22:43:26Z | `main` ← `cursor/phase-4-content-remediation-3916` | — | Deploy run was **queued** at gate time |
| **#7** | Phase 5 linking / sitemap | **MERGED** 22:43:33Z | `main` ← `cursor/phase-5-linking-sitemap-3916` | — | `main` tip; Deploy run was **queued** at gate time |
| **#8** | Phase 6 UX / a11y | **OPEN** | `main` ← `cursor/phase-6-ux-accessibility-3916` | **CONFLICTING** | Blocked vs updated `main`; do not merge |
| **#9** | Phase 7 performance | **OPEN** | phase-6 ← phase-7 | UNKNOWN | Stacked; depends on #8 |
| **#10** | Phase 8 eng / security | **OPEN** | phase-7 ← phase-8 | UNKNOWN | Stacked; Worker API hardening lives here |
| **#11** | Phase 9 regression tests | **OPEN** | phase-8 ← phase-9 | UNKNOWN | Playwright quote path is **mocked** |
| **#12** | Phase 10 handoff | **OPEN** | phase-9 ← phase-10 | UNKNOWN | Tip of intended release stack |

### Auto-deploy behavior

- `.github/workflows/deploy.yml` runs on **every push to `main`** (and `workflow_dispatch`).
- Deploy step: `cloudflare/wrangler-action@v3` with `command: deploy` using `secrets.CF_API_TOKEN` / `CF_ACCOUNT_ID`, then best-effort `npm run cf:sync-redirects`.
- **Merging any further PR into `main` would attempt production deploy.** Gate policy: do not merge until this document is GO (or CONDITIONAL GO with human-approved exceptions) **and** queued Deploy runs are cancelled / secrets posture understood.

### Human action required (not done by agent)

Agent cannot cancel Actions runs (GitHub 403). **Cancel** remaining Deploy workflow runs for merges #5–#7 in the GitHub UI if still queued/in progress, unless intentional.

---

## 2. CI tip

| Surface | Observation |
| ------- | ----------- |
| Release tip commit | `1ed3fa3` on `cursor/phase-10-final-handoff-3916` |
| PR #12 check rollup at gate time | **Empty** (no fresh required-check summary visible on the stacked tip) |
| LHCI (`.lighthouserc.js`) | **Non-required** historically; budgets **unchanged** this gate (perf ≥ 0.90, LCP ≤ 4000 ms, a11y/BP/SEO ≥ 0.95). Phase 7 / FINAL-REPORT: lab runs have **failed** those assertions (example home perf ~0.82, LCP ~4215 ms) |
| Phase 9 smoke | Quote submit **mocked** at `/api/contact` — not production-equivalent |
| `main` Deploy (#1/#2/#4) | **failure** — wrangler missing usable `CLOUDFLARE_API_TOKEN` / `CF_API_TOKEN` wiring in observed logs |
| Branch protection details | API 403 to this integration — required-check names not enumerated here |

**CI tip verdict:** Stack tip is not demonstrated green against LHCI error budgets; Deploy secret wiring on `main` is unreliable/failing. Not release-clear from CI alone.

---

## 3. SEO destructive audit (non-destructive confirmation)

### Unapproved actions — **not applied** in proposed tip

| Unapproved item | Inventory / stance | Tip release behavior |
| --------------- | ------------------ | -------------------- |
| **189 CONSOLIDATE** mass redirects | `url-inventory.json` still lists **189** `CONSOLIDATE` | **Not** bulk-redirected; recommendations remain docs-only (`consolidation-recommendations.md`) |
| Mass noindex | Inventory `NOINDEX` = **1** (`/thank-you`) | Only thank-you / utility exclusions; validators require thank-you noindex and sitemap exclusion |
| Hardscape URL strategy change | Ranking landings classified **KEEP** | Paths remain canonical SoT; still in sitemap; **not** excluded |
| Unintended sitemap removals | Phase 1 evidence live sitemap **418** `<loc>` | Tip `getSitemapUrls()` = **418**; set diff vs evidence **0 removed / 0 added** |

### Hardscape / ranking landings (preserve)

| Path | Inventory | Tip sitemap | Tip excluded? |
| ---- | --------- | ----------- | ------------- |
| `/landscaping-services-in-cedar-falls` | KEEP, sitemap | present | no |
| `/retaining-wall-in-cedar-falls` | KEEP, sitemap | present | no |
| `/paver-patio-installation` | KEEP, sitemap | present | no |
| `/paver-driveway-cedar-falls` | KEEP, sitemap | present | no |
| `/cedar-falls-water-features` | KEEP, sitemap | present | no |

Canonicals remain `https://a1pslandscape.com{path}` per inventory. Tip `SITEMAP_EXCLUDED_PATHS` only: `/thank-you`, `/404`, `/services/retaining-walls`, `/services/paver-patio`, `/services/paver-driveway`, `/services/ponds-water-features` (aliases → ranking landings; pre-existing WP/alias pattern).

### Redirects

- `public/_redirects` (**324** lines) is **unchanged** vs pre-remediation tip `4b8c834` (WordPress migration + existing alias rules, including a small set of `/denver/…` → ranking landings and `/services/retaining-walls` → hardscape).
- **No new mass CONSOLIDATE redirect set** introduced by Phases 0–10.

### URL-level change report — live inventory vs proposed release

| Metric | Live inventory / evidence | Proposed tip (`1ed3fa3`) | Delta |
| ------ | ------------------------- | ------------------------ | ----- |
| Sitemap URL count | 418 (`evidence/live-sitemap.xml`) | 418 | **0** |
| Sitemap URL set | Phase 1 capture | `getSitemapUrls()` | **Identical** |
| Inventory paths | 419 (incl. non-sitemap) | — | CONSOLIDATE rows retained as docs |
| Apex canonical host | `a1pslandscape.com` | same; www locs in tip sitemap = **0** | none |
| Live `robots.txt` | Fetched 200 (agent) | `formatRobotsTxt` tip output | **Byte-identical** to live at gate time |
| Live HTML / sitemap.xml body | CF **challenge** for agent | — | Live HTML SHA **unverified** |
| Content/meta on tip vs old live | Phases 3–5 improve metadata/linking/content honesty | On `main` already (code); **may not be on edge** if Deploy never succeeded | Content change without URL change |
| Phases 6–10 | Not on `main` | UX, fonts/icons/CLS, Worker security, tests, handoff | **Not** production until later merge+deploy |

**SEO gate:** Tip does **not** ship unapproved consolidations / mass noindex / hardscape strategy change / sitemap removals. Safe from a destructive-SEO perspective **if** Deploy is intentional later. Does **not** by itself clear release.

---

## 4. Lighthouse

### Budgets (unchanged — **do not relax**)

From `.lighthouserc.js`:

- `categories:performance` error minScore **0.9**
- `largest-contentful-paint` error max **4000** ms
- a11y / best-practices / SEO error minScore **0.95**
- TBT / CLS / byte-weight / unused-JS / image audits as **warn**

### Homepage LCP element & loading path (investigation)

| Factor | Finding |
| ------ | ------- |
| LCP node | Homepage hero `<img>` via `LcpHeroImage` (`data-hero-lcp`) in `HomeHero` — aerial Cedar Falls still (`siteImages.homeHero` / mobile variant) |
| Priority path | `HeroImagePreload` + `fetchPriority="high"` + AVIF/WebP `<picture>`; `loading=eager` |
| Source weight | `hero-background-image.webp` ~**1.34 MiB**; mobile webp ~**443 KiB** (plus responsive/rocket variants when built) |
| Fonts | Phase 7: self-hosted Inter + Playfair (`app/fonts/*.woff2`) — removes Google Fonts CI flake / render-blocking third-party font CSS |
| Third parties | GA/Ads bootstrap in `app/layout.tsx`; HubSpot on contact (not home primary). Prod contact LH outliers previously attributed to challenge/third-party noise |
| TTFB | Local `out/` serve: negligible. Production TTFB / CF challenge **not** measurable from this agent IP |
| Prior lab (Phase 7 local after fixes) | Home mobile perf **100**, LCP **0.95 s**. Service/location/contact mobile LCP still ~**3.0–3.5 s** |
| Prior LHCI assertion failure (documented) | Home category ~**0.82** vs 0.90; LCP ~**4215** vs 4000 on at least one CI/lab profile |

### Optimization this gate

- **No hero recompression or strategy change shipped.** Remaining mobile LCP on inner pages is already-priority heroes under lab throttle; further gains need measured field/lab evidence or explicit design approval (risk of visual regression).
- **LHCI budgets not weakened.**

### Exception request (if humans want to ship anyway)

Request **explicit approval** to treat LHCI performance/LCP **error** assertions as non-blocking for this release **without** editing `.lighthouserc.js`. Do **not** lower thresholds. Preferred path: green median LHCI (or documented field CrUX) before GO.

**Lighthouse gate:** **Not clear** — budgets intact but not demonstrated green on tip; no new safe LCP fix proven this gate.

---

## 5. Quote / API tests (production-equivalent intent)

### Playwright / Phase 9

`scripts/phase9-regression-smoke.mjs` **intercepts** `**/api/contact` — **insufficient** alone for release.

### Controlled local harness (this gate) — mock `EMAIL`, **no production leads**

Node ESM import of Worker handlers with in-memory `EMAIL.send` sink (`CONTACT_TO_EMAIL=sink@example.com`). **Did not** call live `https://a1pslandscape.com/api/*` (CF challenge + no fabricated prod leads).

| Case | Result |
| ---- | ------ |
| CORS allow `https://a1pslandscape.com` | **PASS** |
| CORS deny `https://evil.example` | **PASS** (no ACAO) |
| Invalid payload → 400 | **PASS** |
| Valid payload + mock EMAIL → 200 / 1 send | **PASS** |
| Missing `EMAIL` binding → 503 | **PASS** |
| Honeypot → 200, **0** sends | **PASS** |
| Oversized Content-Length → 413 | **PASS** |
| Burst same IP → 429 | **PASS** (per-isolate limiter) |
| Reindex bad bearer → 401 | **PASS** |
| Reindex missing secret → 503 | **PASS** |
| Reindex foreign URLs → 400 | **PASS** |
| Duplicate / idempotency | **Documented:** no server-side dedupe; repeat valid POSTs resend |
| Timing-safe compare + rate helper | **PASS** |

### Still unverified for production

| Item | Why unverified |
| ---- | -------------- |
| Live Worker `EMAIL` binding + real mailbox delivery | Would create/risk real leads; CF may challenge agent |
| Staging wrangler with production-like secrets | No approved staging host; preview host returns **410** by design |
| CORS from real browser Origin on live apex | Agent blocked by Bot Management challenge on `/api/*` |
| Global (zone) rate limits / WAF | Isolate map only; dashboard rules not audited live |
| `REINDEX_WEBHOOK_SECRET` / `INDEXNOW_KEY` present on prod | Secrets exist in model docs; live auth probe not run (avoid noise / IndexNow side effects) |
| End-to-end QuoteForm → Worker → inbox | Requires human browser on allowlisted path |

**Quote/API gate:** Handler logic + hardening **PASS** locally. **Production-equivalent live path FAIL / incomplete.**

---

## 6. Cloudflare access

### Do not disable / relax CF protection

Bot Management / challenge remains on. Gate does **not** recommend allowlisting agents broadly or turning off Under Attack / Bot Fight modes.

### How a normal browser can verify

1. Open `https://a1pslandscape.com/` in a standard desktop browser (cookies + JS on).
2. Complete any interstitial challenge if shown once; subsequent navigations should serve site HTML.
3. View-source or DevTools: confirm homepage hero, canonical `<link>`, and no unexpected noindex on indexable pages.
4. Open `/robots.txt` and `/sitemap.xml` — expect policy + ~418 locs.
5. Submit **one** real quote only if intentionally testing lead delivery (not for agents).
6. Optional: Cloudflare dashboard → Workers / deployments → confirm deployed version vs intended git SHA after an approved deploy.

### Agent IP limitations

- Homepage, sitemap.xml (follow), and `/api/*` return **`cf-mitigated: challenge` / HTTP 403** from this cloud agent network.
- `robots.txt` often returns **200** without challenge (observed).
- Therefore: live HTML SHA, response headers on HTML, Lighthouse against production, and live quote POST are **not** reliably automatable here.

### Remains unverified from agent

- Exact live Worker deployment commit vs `main` vs tip  
- Production HTML security headers (non-challenge)  
- Production quote delivery  
- Whether queued Deploy runs #5–#7 eventually succeeded after this write-up  

---

## 7. Env / deploy readiness

| Item | Value / status |
| ---- | -------------- |
| Intended commit for full stack release | Tip `1ed3fa3` (Phase 10) — **not** on `main` |
| Currently on `main` | Through Phase 5 only (`caa8673`) |
| Build | `npm run build:deploy` or `build:deploy:fast` |
| Deploy command | `wrangler deploy` (via `npm run deploy` which also builds + IndexNow) **— DO NOT RUN** |
| Wrangler target | Worker `a1-property-services`; routes `a1pslandscape.com/*`, `www.a1pslandscape.com/*`; assets `out/` |
| Bindings | `ASSETS`; `send_email` → `EMAIL`; vars `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` |
| Secrets (expected) | `INDEXNOW_KEY`, `REINDEX_WEBHOOK_SECRET`, `GOOGLE_PLACES_API_KEY`; GitHub `CF_API_TOKEN`, `CF_ACCOUNT_ID` |
| Migrations | **None** (static export + Worker; no DB schema) |
| GitHub Deploy on `main` | Enabled; recent runs **failing or queued** — treat as **not ready** until secrets verified and STOP override lifted |
| IndexNow on deploy | `npm run deploy` runs `indexnow:submit` — avoid until intentional |

**Env/deploy gate:** Stack incomplete on `main`; Deploy automation unhealthy / unsafe under STOP override.

---

## 8. Rollback

| Step | Action |
| ---- | ------ |
| If a bad Worker version goes live | Cloudflare dashboard → Workers & Pages → `a1-property-services` → Deployments → **Rollback** to prior known-good version |
| Git | Revert merge commit(s) on `main` **or** redeploy previous git SHA with `wrangler deploy` from that checkout (only after override lifted) |
| Redirects | `npm run cf:sync-redirects` is continue-on-error in Actions; verify zone Bulk Redirects if changed |
| Data | No DB migrations to reverse; email leads already sent cannot be unsent |
| Post-rollback checks | `/`, hardscape URLs, `/robots.txt`, `/sitemap.xml` loc count, `/api/contact` OPTIONS/CORS from browser |

**Do not deploy** solely to practice rollback.

---

## 9. Remaining blockers → verdict

| # | Blocker | Severity |
| - | ------- | -------- |
| 1 | **STOP DEPLOY** user override still in force | Hard stop |
| 2 | Stack incomplete: #8 **CONFLICTING**; #9–#12 not merged; full tip ≠ `main` | High |
| 3 | Production-equivalent quote/E2E (live EMAIL / browser) **not** verified | High |
| 4 | CF Bot challenge blocks agent verification of live HTML/API; human browser pass required | High |
| 5 | LHCI error budgets **not** demonstrated green; no new measured LCP fix | Medium–High |
| 6 | `main` auto-Deploy secret/token failures + queued runs need human cancel/confirm | High (safety) |
| 7 | Field CrUX/PSI still unavailable earlier (quota); no post-deploy RUM | Medium |
| 8 | Per-isolate rate limit ≠ zone WAF (known residual) | Low–Medium |

### Cleared / positive signals (do not override blockers)

- SEO destructive actions (189 CONSOLIDATE, mass noindex, hardscape strategy, sitemap removals) **not** in tip  
- Worker API hardening logic verified under mock EMAIL  
- Security dependency cleanup and CORS/auth improvements are directionally good — **still must not rush unverified release**

---

## Final verdict

**NO-GO**
