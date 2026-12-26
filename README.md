# A1 Property Services — Astro website

Editable current website front end for [A1 Property Services](https://a1pslandscape.com/), built with Astro and pinned dependencies. This is a byte-equivalent reconstruction of the V53 public page output after removal of ephemeral Cloudflare-injected analytics/challenge scripts, not the missing original V53 component history. The previous Next.js implementation remains in Git history. See [SOURCE-PROVENANCE.md](SOURCE-PROVENANCE.md).

## Local development

Use Node.js 24 LTS and the committed lockfile.

- `npm ci` installs pinned dependencies.
- `npm run dev` starts a local development server.
- `npm run build` emits the static website into `dist/`. This is an offline build, not a deployment.
- `npm run check:source` validates the route manifest, canonical URL inventory and editable fragments.
- `npm run test:build` compares the built page contents to the assembled source fragments after a build.

## Source architecture

- `src/pages/` — Astro static route renderer.
- `src/recovered/routes.json` — route and fragment inventory (110 canonical routes plus the thank-you and 404 pages).
- `src/recovered/pages/` — editable per-route document metadata and main content.
- `src/recovered/components/` — shared header, footer and browser-runtime HTML fragments.
- `public/` — current verified public assets at their established URLs, crawler resources and retained historical public image/service-icon files.

The public contact API and Cloudflare URL routing are separately managed. The current site contains live analytics/form integration in its source: use isolated mocked network requests and never submit real leads or send production analytics during local testing.

## Validation

Source parity was checked against all 110 canonical page responses and the two public noncanonical pages, with only the observed dynamic edge injections excluded. Verified referenced public assets were SHA-checked. Legacy public image/service-icon files were retained from the previous Git tree, but were not all individually compared to the live deployment. The full private recovery evidence is retained separately from this public source tree.

## Release controls

No deployment workflow, server secrets, Worker implementation, or production bindings are included. Do not publish this source automatically. The existing Cloudflare Worker, contact handling and redirect rules require separate release review. Future releases require explicit owner authorization, strict all-100 Lighthouse review, responsive/browser/accessibility and form/consent verification, and rollback readiness. Source synchronization is not production deployment.

## QA

`npm ci`, `npm run check:source`, `npm run build`, and `npm run test:preview` check
the review build. `npm run build:release` followed by `npm run test:build`
checks release HTML. The release artifact qualified by Lighthouse is tracked
separately from the legacy-media archive. CI is read-only and does not deploy.

## Production release workflow

The manual release preflight intentionally fails closed. A production release
requires an owner-approved exact commit and complete artifact digest, independent
all-100 route/device evidence, a reconciled complete historic asset-path ledger,
the verified original Worker runtime and binding configuration, plus a protected
production reviewer environment. Current recovery has not verified the complete
historical deployed asset manifest. Do not use the review artifact as a deployment
payload. No production credentials, Worker runtime, raw QA logs, or authentication
data are included in this public source repository.
