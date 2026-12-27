# A1 V54k compatibility release (source-only)

Approved editable V54k Astro source emits 110 canonical pages plus thank-you and 404. The release public subset is exactly 900 objects selected by the checked-in frozen SHA256 manifest; all 6,895 other historical public Git entries remain untouched. The generated subset is ignored, verified byte-for-byte and selected by Astro publicDir for build and dev. A new reviewed release requires a deliberately updated manifest and fresh applicable qualification. No historic production files were deleted.

Use Node 24.24.0 and npm lockfile:

    npm ci --no-audit --no-fund
    npm run check:source
    npm run build
    npm run test:preview
    npm run build:release
    npm run test:build
    node runtime/build-compat-release.mjs

Reproduces exact 1025 frozen package file hashes and 1012 frontend files. Artifact SHA256 ff0b2a62ed0e1c3d426d42e83e4752a033cabb73f50e9e2c7e92c6c0e0bdd929 and manifest SHA256 7cbc670b43e62e784120a05340b2c7835cb7e4c3b40f651e86c03c65fe234809. Output runtime/compat-production-output is ignored. The original ten V53 modules are recovered exact program bytes; secret values, backend data, credentials and private stage/QA logs are excluded. Source CI and manual verification have no deployment step or production credentials.

Verify owner-approved private preview, strict 220 all-100 Lighthouse cases or exact resource identity inheritance, 550 responsive checks, mocked no-send/consent/legacy routing and private stage read-only proof. Prior production V53 must remain frozen, with its existing contact/redirect/backend bindings untouched. Candidate must be distinct a1-property-services-v54k, no workers.dev/preview/routes on upload, exact ASSETS and V53 service (no cycle). Verify uploaded code/assets and 100% version before cutover. Never upload candidate to old V53.

Under separate explicit owner authorization, snapshot active zone route IDs, exact case-sensitive patterns, script, fail-open=false, DNS and TLS, current V53 version/deployment, candidate and its V53 binding. Use supported Cloudflare PUT /zones/{zone_id}/workers/routes/{route_id} to replace script on exact apex route first (pattern remains identical); verify fresh route state, HTTPS canonical GET/HEAD exact body/art, security/cache, key redirects, historical fallback and no-send backend readiness. Then reassign existing www route, verify canonical redirect preserving path/query. No new route, delete/recreate, DNS change or wildcard expansion. On failure or uncertainty stop, read actual state, restore only changed routes in reverse order to preserved old V53 using same PUT and test old live responses. Never submit actual leads, analytics/payment or change credentials.

Private strict and stage evidence is retained separately; review and claims must distinguish no-send fixtures from real production submissions.
