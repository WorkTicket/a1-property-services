# Lead-path QA — 2026-11-22

## Call path (inspect)

| Check | Result |
| --- | --- |
| Header / contact `tel:` | `+1 (319) 464-1889` present on `/contact` |
| Sticky mobile Call Now | Present on contact form viewport |

Live mobile dial not executed from this workstation (no physical handset automation).

## Form path (labeled submit)

| Field | Value |
| --- | --- |
| Name | `SEO QA Test - Kinexis (DO NOT CALL)` |
| Phone | `(319) 555-0100` |
| City | Cedar Falls |
| Service | Landscape Design |
| Email | `seo-qa-kinexis+a1-2026-11-22@example.com` |
| Details | `LABELED SEO QA TEST 2026-11-22 — DO NOT CALL…` |
| Outcome | Redirected to `/thank-you` (“We Got It!”) |

**Discard this lead** in inbox / CRM if received.

## Pre-deploy copy note

Live `/contact` still showed “We’ll respond within 1 business day” under the form (QuoteForm). Fixed in repo to “We typically respond within 24 hours”; live until deploy.
