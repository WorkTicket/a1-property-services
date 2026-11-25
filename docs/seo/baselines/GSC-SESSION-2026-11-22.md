# GSC session — 2026-11-22

**Property:** `https://a1pslandscape.com/` (URL-prefix; accessible as `wehrcoltonduane@gmail.com`)  
**Domain property** `sc-domain:a1pslandscape.com` still not shared to this account (optional later).

## Actions taken in GSC

| Action | Result |
| --- | --- |
| Submit sitemap | `sitemap.xml` submitted successfully |
| URL Inspection | Live-tested `/landscape-installation/`; **indexing requested** (was stale 404 in index) |
| Confirmed water features | `/cedar-falls-water-features` already **indexed** |
| Snow re-crawl | `/services/snow-removal` indexed; **indexing requested again** for post-SEO content refresh |
| HTTPS report | **0** non-HTTPS issues; 40 HTTPS URLs |
| CWV | Not enough CrUX data (mobile + desktop) |

## Page indexing (last update 11/15/26)

| Bucket | Count | Notes |
| --- | --- | --- |
| Indexed | 360 | Down from ~425 (Aug) — expected after consolidations |
| Not indexed | 168 | 6 active reasons |
| Page with redirect | 78 | Expected (ranking + exploratory 301s). Healthy |
| Crawled – not indexed | 57 | Google systems; soft. Watch after sitemap |
| Discovered – not indexed | 29 | Validation **Passed** |
| Blocked by robots.txt | 1 | `/?s={search_term_string}` — intentional (`Disallow: /?s=`) |
| Not found (404) | 2 | `/ *` and `/landscape-installation/` — **already 301 live**; validation Started 11/12 |
| Redirect error | 1 | `/ponds-and-water-gardens/` — **already single-hop 301** to water features; validation Started 11/12 |

## Performance baseline

### 28 days

- Clicks: **35**
- Impressions: **4.83K**
- CTR: **0.7%**
- Avg position: **20.1**

Top queries (approx, from UI):

| Query | Clicks | Impr | CTR | Pos |
| --- | ---: | ---: | ---: | ---: |
| a1 property services | 3 | 55 | 5.5% | 18.1 |
| snow removal near me | 1 | 29 | 3.4% | 20.6 |
| aone properties | 1 | 1 | 100% | 12.0 |
| cedar falls landscaping | 0 | 116 | 0% | 22.8 |
| lawn care cedar falls iowa | 0 | 69 | 0% | 21.6 |
| waverly landscaping | 0 | 59 | 0% | 12.4 |

### 3 months

- Clicks: **154** · Impressions: **20.4K** · CTR: **0.8%** · Pos: **21.2**

## No code changes required from this session

Live Worker already 301s the GSC 404 / redirect-error examples. Sitemap now registered. Keep weekly scorecard on 28-day totals above.
