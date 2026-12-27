# A1 Property Services â€” Astro website

Editable current website front end for [A1 Property Services](https://a1pslandscape.com/), built with Astro and pinned dependencies. This is a byte-equivalent reconstruction of the V53 public page output after removal of ephemeral Cloudflare-injected analytics/challenge scripts, not the missing original V53 component history. The previous Next.js implementation remains in Git history. See [SOURCE-PROVENANCE.md](SOURCE-PROVENANCE.md).

## Local development

Use Node.js 24 LTS and the committed lockfile.

- `npm ci` installs pinned dependencies.
- `npm run dev` starts a local development server.
- `npm run build` emits the static website into `dist/`. This is an offline build, not a deployment.
- `npm run check:source` validates the route manifest, canonical URL inventory and editable fragments.
- `npm run test:build` compares the built page contents to the assembled source fragments after a build.

## Source architecture

- `src/pages/` â€” Astro static route renderer.
- `src/recovered/routes.json` â€” route and fragment inventory (110 canonical routes plus the thank-you and 404 pages).
- `src/recovered/pages/` â€” editable per-route document metadata and main content.
- `src/recovered/components/` â€” shared header, footer and browser-runtime HTML fragments.
- `public/` â€” current verified public assets at their established URLs, crawler resources and retained historical public image/service-icon files.

The public contact API and Cloudflare URL routing are separately managed. The current site contains live analytics/form integration in its source: use isolated mocked network requests and never submit real leads or send production analytics during local testing.

## Validation

Source parity was checked against all 110 canonical page responses and the two public noncanonical pages, with only the observed dynamic edge injections excluded. Verified referenced public assets were SHA-checked. Legacy public image/service-icon files were retained from the previous Git tree, but were not all individually compared to the live deployment. The full private recovery evidence is retained separately from this public source tree.

## Release controls

This repository preserves all historic public Git media and reproduces the exact reviewed V54k deployment front end through the 900-item manifest-driven public subset. The original V53 Worker stays frozen as rollback and fallback, and new routing is qualified independently. See [the protected release procedure](runtime/RELEASE-PROCEDURE.md). Both CI and manual release verification are source-only; no workflow uploads or promotes production. Never submit real contact forms or analytics from a preview.

V55 gallery review adds three high-DPR AVIF alternatives only. Current strict identity and version-safe deployment procedure are documented in runtime/RELEASE-PROCEDURE.md.
