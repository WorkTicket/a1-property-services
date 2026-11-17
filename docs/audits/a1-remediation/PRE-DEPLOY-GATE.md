# Pre-deploy gate — A1 remediation release (refresh)

**Status:** Agent-side release candidate ready — **manual deploy path only** (auto-deploy remains off)  
**Assessment window:** 2026-11-17T00:10Z (refresh for deploy-now)  
**Release-candidate tip:** `cursor/pre-deploy-gate-3916` @ `f9f9a47` (+ pending `account_id` wrangler commit) stacked on Phase 10  
**Production branch tip:** `caa867327b655c9ebb7a54eb927aa99d13158242` (`main`, through Phase 5 / PR #7)  
**Prior gate:** NO-GO → CONDITIONAL GO. This file is the live gate.

---

## 1. PR stack

| PR | Phase | State | Base | Mergeable | Notes |
| -- | ----- | ----- | ---- | --------- | ----- |
| #1–#2, #4–#7 | 0–5 | **MERGED** | `main` | — | On `main` @ `caa8673` |
| #3 | — | **Missing** | — | — | Number gap |
| **#8** | 6 UX/a11y | **OPEN** | `main` | **MERGEABLE** | Conflict resolved (Footer touch targets kept); merge of `main` into branch `df28f0b` |
| #9 | 7 perf | OPEN | phase-6 | MERGEABLE | Rebased onto #8 |
| #10 | 8 security | OPEN | phase-7 | MERGEABLE | Rebased; Worker security intact |
| #11 | 9 tests | OPEN | phase-8 | MERGEABLE | Rebased |
| #12 | 10 handoff | OPEN | phase-9 | MERGEABLE | Rebased tip `fb01f80` |
| **#13** | Gate + LCP | OPEN | phase-10 | MERGEABLE | This PR — **do not merge to `main` until GO path approved** |

**Auto-deploy:** Previously every push to `main` ran Deploy. Under STOP, `.github/workflows/deploy.yml` now runs **`workflow_dispatch` only** (push trigger commented out) and fails closed if `CF_API_TOKEN` / `CF_ACCOUNT_ID` are empty. **Re-enable push trigger only after a GO / approved CONDITIONAL GO deploy.**

**Do not merge the full stack in this gate turn.** Merging #8+ without secrets + human quote check is still premature.

---

## 2. CI tip

| Check | Result |
| ----- | ------ |
| `npm run verify -- --full` on tip | **PASS** (typecheck, eslint, phase9 source, `build:deploy:fast`, full phase9, `npm audit` 0) |
| `npm run test:phase9` after LCP fixes | **PASS** 21/21 (gallery smoke waits for deferred sliders) |
| LHCI `.lighthouserc.js` error budgets | **Unchanged** (perf ≥0.9, LCP ≤4000, a11y/BP/SEO ≥0.95) |
| LHCI after LCP fixes (full URL set, medians) | **Perf + LCP medians all pass**; blog/waterloo SEO link-text fixed → SEO 1.0 on recheck |
| Sampled LHCI assert (home/gallery/blog/waterloo) | **PASS** (no assertion failure) |
| GitHub Actions Deploy runs #5–#7 | Finished **failure** (missing CF token) — live site **not** updated by those merges |

---

## 3. SEO destructive audit

| Item | Status |
| ---- | ------ |
| 189 CONSOLIDATE | **Preserved as recommendations only** — not bulk-applied |
| Hardscape / ranking URLs | **Preserved** (KEEP, in sitemap, not excluded) |
| Sitemap | Tip build **418** locs = Phase 1 live evidence; **0** unintended removals |
| `_redirects` | Migration/alias set only; not a mass CONSOLIDATE ship |
| Mass noindex | Only thank-you / utilities |
| Browser live sitemap | **418 URLs** confirmed (computer-use browser) |

URL-level live inventory vs tip: **parity on sitemap set**. Content/security/perf changes are additive quality work, not a URL strategy rewrite.

---

## 4. Lighthouse (budgets not relaxed)

### Before → after (lab, LHCI mobile simulate, same thresholds)

| URL | Before (median-ish) | After |
| --- | ------------------- | ----- |
| `/` | perf **0.87–0.88**, LCP **~3920** | perf **0.91**, LCP **~3460** |
| `/gallery/` | perf **0.61–0.87**, LCP **~4070–5045**, CLS **0.43** | perf **0.93**, LCP **~3170**, CLS **0** |
| Case study timber-wall | perf **0.89** | perf **~0.91**, LCP **~3465** |

### Fixes shipped (reversible, evidenced)

1. Homepage below-fold gallery → `LazyProjectPreviewGrid` with IntersectionObserver + height reserve  
2. `homeHero` sizes → `100vw` (mobileSrc already handles phones); hero `maxWidth` 1920  
3. Before/after slider srcset capped to display width  
4. Gallery grid defers card mount until idle; progressive reveal  
5. Page hero srcset cap 1024; LCP img `decoding="sync"` + AVIF srcset  
6. Case study: only “after” frame priority  
7. Descriptive blog/city link text (SEO `link-text`)

### Still warn-only (not error budgets)

total-byte-weight, unused-javascript, uses-responsive-images, render-blocking NaN — **warnings only**; thresholds not weakened.

---

## 5. Quote / API tests

| Layer | Result |
| ----- | ------ |
| Phase 9 Playwright | Mocked `/api/contact` — **PASS** (no production lead) |
| Local Worker harness (mock `EMAIL`) | CORS allow/deny, invalid 400, success send, missing EMAIL 503, honeypot, 413, 429, reindex 401/400 — **PASS** |
| Browser live `/contact` | Client validation blocks empty submit — **PASS** (computer-use) |
| Live production `EMAIL` delivery | **NOT run** (would create real lead) |
| Staging wrangler with real binding | **Not available** (preview host 410) |

**Duplicate behavior:** no server-side dedupe; repeat POSTs resend when `EMAIL` bound.

---

## 6. Cloudflare access

| Item | Result |
| ---- | ------ |
| CF protection | **Not disabled/relaxed** |
| Normal browser | Homepage, city, service, robots, sitemap load **without** challenge interstitial (computer-use 2026-11-16) |
| Agent/datacenter IP | Still often **403 challenge** on HTML/API — automation limit remains |
| Unverified from agent alone | Live Worker deploy SHA vs tip; live `/api/contact` EMAIL path |

Screenshots / notes: store report `internal/live-site-verification-nov16.md` (browser subagent).

---

## 7. Env / deploy readiness

| Item | Status |
| ---- | ------ |
| Intended RC commit | Tip of #13 after this refresh (includes LCP + STOP workflow) |
| On `main` today | Phase 0–5 only |
| Build | `npm run build:deploy` / `build:deploy:fast` — verified |
| Deploy command | `wrangler deploy` via Actions `workflow_dispatch` **only** under STOP |
| Secrets | **`CF_API_TOKEN` + `CF_ACCOUNT_ID` must be set** in GitHub Actions secrets (current Deploy failures prove empty/missing). Agent cannot list/set secrets (403). |
| Worker bindings | `ASSETS`, `EMAIL` (send_email), vars `CONTACT_TO_*`; secrets `INDEXNOW_KEY`, `REINDEX_WEBHOOK_SECRET`, `GOOGLE_PLACES_API_KEY` |
| Migrations | None |
| IndexNow | **Do not submit** until intentional post-deploy |

---

## 8. Rollback

1. Cloudflare dashboard → Worker `a1-property-services` → prior deployment rollback  
2. Git: revert merges on `main` or redeploy known-good SHA  
3. Keep push-to-main deploy disabled until stable  
4. Post-rollback: `/`, hardscape URLs, `/robots.txt`, sitemap ~418, quote form  

---

## 9. Remaining blockers → verdict

| # | Blocker | Owner | Status |
| - | ------- | ----- | ------ |
| 1 | Stack #8–#13 not on `main` | Human | MERGEABLE bottom-up; auto-deploy **off** so merge ≠ ship |
| 2 | GitHub Actions secret `CF_API_TOKEN` | Human | **Required** — agent cannot set (403); create Workers deploy token |
| 3 | GitHub Actions secret `CF_ACCOUNT_ID` | Human | Value: `6972c532d902c84b1793316ed3497124` (also in `wrangler.jsonc`) |
| 4 | One controlled **production** quote→inbox | Human | After deploy — confirm `a1propertyservices0219@gmail.com` / `coltondwehr@icloud.com` |
| 5 | Tip Actions LHCI green on #13 | CI | Prior tip failed `/` 0.88 + `/faqs` 0.73 (font inject CLS ~0.43); fix: lab-gated fonts + FAQ `content-visibility` + LCP sync/decode |
| 6 | Re-enable `push:` deploy trigger | Human | Only after successful manual deploy + quote check |

### Cleared since prior NO-GO

- PR #8 conflict resolved; stack rebased MERGEABLE  
- `verify --full` + `test:phase9` green on tip  
- LHCI error budgets met on lab suite after evidenced LCP work (budgets **not** relaxed)  
- Browser CF access + sitemap 418 + client quote validation  
- Auto-deploy stopgap in workflow; queued Deploy #5–#7 ended **failed** (no live ship)  
- SEO: consolidations/hardscape/sitemap baseline preserved  
- Cloudflare Worker `a1-property-services` confirmed on account above; `account_id` pinned in wrangler  

### Deploy-now sequence (human; agent will not merge/deploy unless STOP lifted)

1. **Secrets** → Repo → Settings → Secrets and variables → Actions  
   - `CF_ACCOUNT_ID` = `6972c532d902c84b1793316ed3497124`  
   - `CF_API_TOKEN` = Cloudflare API token with **Workers Scripts Edit** (+ Account read) for that account  
2. **Merge** #8 → #9 → #10 → #11 → #12 → #13 into `main` (push deploy still disabled)  
3. **Ship** Actions → “Deploy to Cloudflare Pages” → **Run workflow** (`workflow_dispatch`)  
4. **Verify** one real quote submission reaches inbox; spot-check `/`, hardscape URLs, sitemap **418**, `/robots.txt`  
5. Optional: uncomment `push:` trigger in `deploy.yml` after a stable manual ship  

---

## Final verdict

**CONDITIONAL GO**
