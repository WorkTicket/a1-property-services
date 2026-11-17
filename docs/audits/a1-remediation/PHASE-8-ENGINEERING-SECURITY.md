# Phase 8 — Engineering, Security & Production Baseline

**Status:** Complete (evidence-based; no invented vulns / no arbitrary middleware)  
**Branch:** `cursor/phase-8-engineering-security-3916`  
**Depends on:** Phase 7 head (`cursor/phase-7-performance-3916` / PR #9)  
**Audit window:** 2026-11-16  
**Stack:** Next.js static export → Cloudflare Worker (`worker/index.js`) + Assets (`out/`)

## Scope

1. Engineering: TypeScript, dependencies, build/deploy config, env vars, forms, Worker API routes, integrations.  
2. Security: secrets posture, validation, XSS/CSRF-relevant controls, rate limits, dependency vulns, headers, HTTPS/redirects, third-party scripts.  
3. Production: hosting, build command, domain, preview isolation, redirects, cache/headers; verify live where possible.  
4. Do **not** start Phase 9.

## Commands run

| Command | Result |
| ------- | ------ |
| `npx tsc --noEmit` | Pass (after dependency upgrades) |
| `npm audit` (start of Phase 8) | **16** vulnerabilities (8 moderate, 7 high, 1 critical) |
| `npm audit fix` | Cleared to **0** vulnerabilities |
| `npm audit` (after fix) | **0** |
| Worker API security smoke (Node) | Pass (CORS, honeypot, length limits, reindex auth/URL filter, rate-limit helper) |
| Production `curl` / Playwright homepage | **403 Cloudflare challenge** from this agent network (bot mitigation) |
| Production `https://a1pslandscape.com/robots.txt` | **200** `text/plain` (Worker-generated policy content observed) |

## Architecture (verified)

| Area | Evidence |
| ---- | -------- |
| Hosting | Cloudflare Worker + static assets (`wrangler.jsonc` `assets.directory: out`, `run_worker_first: true`) |
| Build / deploy | `npm run build:deploy:fast` then `wrangler deploy` (`.github/workflows/deploy.yml` on `main`) |
| Canonical host | Apex `https://a1pslandscape.com`; Worker 301 www/HTTP → apex |
| Preview | `preview.a1pslandscape.com` returns **410** with disable message |
| Public APIs | Worker: `/api/contact`, `/api/reviews`, `/api/reindex` (Next `app/api/reviews` is static-export fallback only) |
| Forms | `QuoteForm` → `POST /api/contact`; HubSpot embed on `ContactForm` (contact page) |
| Secrets | Worker: `wrangler secret put` for `INDEXNOW_KEY`, `REINDEX_WEBHOOK_SECRET`, `GOOGLE_PLACES_API_KEY`; `.env.local` gitignored |
| Committed public IDs | `.env.production` holds `NEXT_PUBLIC_GA_ID` / `NEXT_PUBLIC_GOOGLE_ADS_ID` only (intentional public tags) |

## Findings → severity → evidence → action

| Sev | Finding | Evidence | Action |
| --- | ------- | -------- | ------ |
| **Critical** (dep) | Next.js advisories including `next/og` RCE range + related cache issues on 16.3.5 | `npm audit`: GHSA-vcvr-r3jv-pc5j (≥16.2.0 \<16.3.6); app does **not** use `next/og`, but unpatched runtime still flagged | Upgraded **next → 16.4.6** (+ aligned `@next/bundle-analyzer` / `eslint-config-next`); `npm audit` → 0 |
| High (dep) | sharp / wrangler / undici / zod / eslint-typescript transitive issues | `npm audit` before fix | Resolved via `npm audit fix` (zod **4.6.7**, wrangler **4.163.0**, sharp **0.35.5**, etc.) |
| High | `/api/contact` open CORS (`*`) + no rate limit + unbounded field lengths | `worker/api/contact.js` pre-change | Origin allowlist; Content-Length cap 8 KiB; field max lengths; best-effort IP rate limit (8/hour/isolate); HTML escape retained |
| Medium | `/api/reindex` bearer compare not timing-safe; optional `urls[]` not host-restricted | `worker/api/reindex.js` | `timingSafeEqualString`; allow only `https://(www.)a1pslandscape.com` URLs; rate limit; CORS allowlist |
| Medium | `/api/reviews` CORS `*` | `worker/api/reviews.js` | Same-origin allowlist CORS helper |
| Medium | Client quote schema lacked max lengths / email format | `QuoteForm.tsx` zod | Align max lengths + optional email refine with Worker |
| Low | Local `serve.json` missing security headers present on Worker | `serve.json` | Added nosniff / Referrer-Policy / X-Frame-Options / Permissions-Policy for local parity |
| Low | `.env.local.example` still mentioned Vercel | File text | Rewrote for Cloudflare Worker secrets model |
| Info | Full site CSP not set on Worker HTML responses | `SECURITY_HEADERS` in `worker/index.js` has HSTS, COOP, XFO, nosniff, Referrer-Policy, Permissions-Policy — **no** app CSP | **Not added** — GA/gtag, HubSpot, Cloudflare challenge need broad script/connect sources; broken CSP would regress conversions. CF Bot Fight challenge pages inject their own CSP. |
| Info | In-Worker rate limit is per-isolate | Workers runtime | Documented remaining risk; prefer Cloudflare WAF / Rate Limiting rules in dashboard for global enforcement |
| Info | CSRF | Same-site JSON POST + Origin allowlist; no cookie session for contact | Acceptable for this public lead form; Origin check adds friction for drive-by cross-site posts |
| Info | XSS via `dangerouslySetInnerHTML` | Mostly `JSON.stringify` JSON-LD + validated gtag bootstrap (`isValidGaId` / `isValidAdsId`) | No change; contact email HTML escapes user fields |
| Info | AuthZ | No end-user auth; reindex requires bearer secret | OK |
| Info | Uploads | None in app | N/A |

## Production verification

| Check | Result |
| ----- | ------ |
| Intended host | `a1pslandscape.com` / `www` routes in `wrangler.jsonc` |
| HTTPS / apex | Worker code enforces HTTPS + apex 301; live homepage from this agent receives **CF challenge 403** so Worker HTML headers not directly observed on `/` |
| Security headers (challenge response) | HSTS, X-Frame-Options, nosniff, COOP observed on challenge pages |
| `robots.txt` live | 200; content matches Worker `formatRobotsTxt` policy comments |
| Preview isolation | Code path returns 410 for `preview.a1pslandscape.com` (not re-probed live this run) |
| Deployed git SHA vs local | **Not verified** — no non-destructive SHA endpoint; CF challenge blocks HTML inspection from this network. Confirm after merge via dashboard / authenticated deploy logs. |
| Destructive prod commands | **None** run |

## Changes in this PR

1. Dependency upgrade (`package.json` / lockfile) — `npm audit` clean.  
2. `worker/api/security.js` — shared CORS allowlist, timing-safe compare, rate limit, Content-Length guard.  
3. Hardened `worker/api/contact.js`, `reindex.js`, `reviews.js`.  
4. `QuoteForm.tsx` validation alignment.  
5. `serve.json` header parity.  
6. `.env.local.example` Cloudflare-oriented secret docs.

## Remaining risks

1. **CF Bot Management** may challenge automated clients (including this agent) — human browsers / allowlisted monitoring needed for ongoing header checks.  
2. **Global contact spam** — isolate rate limits help but are not zone-wide; configure Cloudflare Rate Limiting / WAF if spam appears.  
3. **No application CSP** — intentional; revisit with report-only CSP after inventory of third-party script hosts.  
4. **HubSpot forms script** — third-party trust boundary on contact page unchanged.  
5. **GOOGLE_PLACES_API_KEY** — must remain Worker secret (not `NEXT_PUBLIC_`); Places key abuse limited by GCP quotas if leaked.  
6. **Phase 7 font CI fix** is upstream of this stack; Performance Budget on older phase branches may still fail until stack merges.

## Gate status

| Check | Result |
| ----- | ------ |
| Evidence-based engineering/security review | **Pass** |
| Dependency vulns triaged | **Pass** (0 after fix) |
| Verified API hardening | **Pass** |
| Secrets not exposed in PR | **Pass** |
| Production verification (partial) | **Pass with limits** (robots OK; homepage SHA/headers blocked by CF challenge) |
| Phase 9 started | **No** |
