# Location Mismatch Report
**Phase:** 1 — SEO inventory (read-only)
**Scope:** Incorrect *primary* location references — not every Cedar Falls mention (NAP, org schema, ranking-landing brand URLs excluded from “every mention” noise).

**Pages with findings:** 11

## Classification of reference types
| Type | Meaning | Action posture |
| --- | --- | --- |
| `wrong_primary_city_cedar_falls` | Title/H1 primarily names CF on a non-CF location page | Fix template |
| `meta_describes_wrong_city` | Meta description names CF without intended city | Fix metadata |
| `missing_intended_city` | Title/H1 lacks intended city while naming another | Fix metadata |
| `trust_copy_hardcodes_cf_bhc` | Shared “Based in Cedar Falls… Black Hawk County soil” trust point on non-CF city hubs | Fix shared city template |
| `trust_copy_hardcodes_cf_waterloo_bhc` | Shared 5-star/trust blurb naming CF/Waterloo/BHC on non-CF hubs | Fix shared city template |
| `hardscape_links_to_cedar_falls_ranking_url` | Non-CF city **hub main content** deep-links hardscape to CF ranking URLs | Product/SEO decision (approval if URL strategy changes) |

## Expected / acceptable CF mentions (not counted as mismatches by themselves)
- Business NAP / LocalBusiness address in Cedar Falls (footer/schema)
- Sitewide nav/footer links to CF ranking landings
- Organization JSON-LD
- True HQ facts **on company/about pages**; the same trust block reused as primary local proof on other city hubs *is* flagged above

## Findings by severity type

### `hardscape_links_to_cedar_falls_ranking_url` (44)
- `/denver` (city_hub, intended **Denver**): City hub main content for Denver links retaining walls to /retaining-wall-in-cedar-falls
- `/denver` (city_hub, intended **Denver**): City hub main content for Denver links paver patio to /paver-patio-installation
- `/denver` (city_hub, intended **Denver**): City hub main content for Denver links paver driveway to /paver-driveway-cedar-falls
- `/denver` (city_hub, intended **Denver**): City hub main content for Denver links water features to /cedar-falls-water-features
- `/dike` (city_hub, intended **Dike**): City hub main content for Dike links retaining walls to /retaining-wall-in-cedar-falls
- `/dike` (city_hub, intended **Dike**): City hub main content for Dike links paver patio to /paver-patio-installation
- `/dike` (city_hub, intended **Dike**): City hub main content for Dike links paver driveway to /paver-driveway-cedar-falls
- `/dike` (city_hub, intended **Dike**): City hub main content for Dike links water features to /cedar-falls-water-features
- `/dunkerton` (city_hub, intended **Dunkerton**): City hub main content for Dunkerton links retaining walls to /retaining-wall-in-cedar-falls
- `/dunkerton` (city_hub, intended **Dunkerton**): City hub main content for Dunkerton links paver patio to /paver-patio-installation
- `/dunkerton` (city_hub, intended **Dunkerton**): City hub main content for Dunkerton links paver driveway to /paver-driveway-cedar-falls
- `/dunkerton` (city_hub, intended **Dunkerton**): City hub main content for Dunkerton links water features to /cedar-falls-water-features
- `/elk-run-heights` (city_hub, intended **Elk Run Heights**): City hub main content for Elk Run Heights links retaining walls to /retaining-wall-in-cedar-falls
- `/elk-run-heights` (city_hub, intended **Elk Run Heights**): City hub main content for Elk Run Heights links paver patio to /paver-patio-installation
- `/elk-run-heights` (city_hub, intended **Elk Run Heights**): City hub main content for Elk Run Heights links paver driveway to /paver-driveway-cedar-falls
- `/elk-run-heights` (city_hub, intended **Elk Run Heights**): City hub main content for Elk Run Heights links water features to /cedar-falls-water-features
- `/evansdale` (city_hub, intended **Evansdale**): City hub main content for Evansdale links retaining walls to /retaining-wall-in-cedar-falls
- `/evansdale` (city_hub, intended **Evansdale**): City hub main content for Evansdale links paver patio to /paver-patio-installation
- `/evansdale` (city_hub, intended **Evansdale**): City hub main content for Evansdale links paver driveway to /paver-driveway-cedar-falls
- `/evansdale` (city_hub, intended **Evansdale**): City hub main content for Evansdale links water features to /cedar-falls-water-features
- `/hudson` (city_hub, intended **Hudson**): City hub main content for Hudson links retaining walls to /retaining-wall-in-cedar-falls
- `/hudson` (city_hub, intended **Hudson**): City hub main content for Hudson links paver patio to /paver-patio-installation
- `/hudson` (city_hub, intended **Hudson**): City hub main content for Hudson links paver driveway to /paver-driveway-cedar-falls
- `/hudson` (city_hub, intended **Hudson**): City hub main content for Hudson links water features to /cedar-falls-water-features
- `/jesup` (city_hub, intended **Jesup**): City hub main content for Jesup links retaining walls to /retaining-wall-in-cedar-falls
- `/jesup` (city_hub, intended **Jesup**): City hub main content for Jesup links paver patio to /paver-patio-installation
- `/jesup` (city_hub, intended **Jesup**): City hub main content for Jesup links paver driveway to /paver-driveway-cedar-falls
- `/jesup` (city_hub, intended **Jesup**): City hub main content for Jesup links water features to /cedar-falls-water-features
- `/la-porte-city` (city_hub, intended **La Porte City**): City hub main content for La Porte City links retaining walls to /retaining-wall-in-cedar-falls
- `/la-porte-city` (city_hub, intended **La Porte City**): City hub main content for La Porte City links paver patio to /paver-patio-installation
- `/la-porte-city` (city_hub, intended **La Porte City**): City hub main content for La Porte City links paver driveway to /paver-driveway-cedar-falls
- `/la-porte-city` (city_hub, intended **La Porte City**): City hub main content for La Porte City links water features to /cedar-falls-water-features
- `/parkersburg` (city_hub, intended **Parkersburg**): City hub main content for Parkersburg links retaining walls to /retaining-wall-in-cedar-falls
- `/parkersburg` (city_hub, intended **Parkersburg**): City hub main content for Parkersburg links paver patio to /paver-patio-installation
- `/parkersburg` (city_hub, intended **Parkersburg**): City hub main content for Parkersburg links paver driveway to /paver-driveway-cedar-falls
- `/parkersburg` (city_hub, intended **Parkersburg**): City hub main content for Parkersburg links water features to /cedar-falls-water-features
- `/waterloo` (city_hub, intended **Waterloo**): City hub main content for Waterloo links retaining walls to /retaining-wall-in-cedar-falls
- `/waterloo` (city_hub, intended **Waterloo**): City hub main content for Waterloo links paver patio to /paver-patio-installation
- `/waterloo` (city_hub, intended **Waterloo**): City hub main content for Waterloo links paver driveway to /paver-driveway-cedar-falls
- `/waterloo` (city_hub, intended **Waterloo**): City hub main content for Waterloo links water features to /cedar-falls-water-features
- … 4 more

### `trust_copy_hardcodes_cf_bhc` (11)
- `/denver` (city_hub, intended **Denver**): Shared trust point: “Based in Cedar Falls… Black Hawk County soil…” on non-CF city hub
- `/dike` (city_hub, intended **Dike**): Shared trust point: “Based in Cedar Falls… Black Hawk County soil…” on non-CF city hub
- `/dunkerton` (city_hub, intended **Dunkerton**): Shared trust point: “Based in Cedar Falls… Black Hawk County soil…” on non-CF city hub
- `/elk-run-heights` (city_hub, intended **Elk Run Heights**): Shared trust point: “Based in Cedar Falls… Black Hawk County soil…” on non-CF city hub
- `/evansdale` (city_hub, intended **Evansdale**): Shared trust point: “Based in Cedar Falls… Black Hawk County soil…” on non-CF city hub
- `/hudson` (city_hub, intended **Hudson**): Shared trust point: “Based in Cedar Falls… Black Hawk County soil…” on non-CF city hub
- `/jesup` (city_hub, intended **Jesup**): Shared trust point: “Based in Cedar Falls… Black Hawk County soil…” on non-CF city hub
- `/la-porte-city` (city_hub, intended **La Porte City**): Shared trust point: “Based in Cedar Falls… Black Hawk County soil…” on non-CF city hub
- `/parkersburg` (city_hub, intended **Parkersburg**): Shared trust point: “Based in Cedar Falls… Black Hawk County soil…” on non-CF city hub
- `/waterloo` (city_hub, intended **Waterloo**): Shared trust point: “Based in Cedar Falls… Black Hawk County soil…” on non-CF city hub
- `/waverly` (city_hub, intended **Waverly**): Shared trust point: “Based in Cedar Falls… Black Hawk County soil…” on non-CF city hub

### `trust_copy_hardcodes_cf_waterloo_bhc` (11)
- `/denver` (city_hub, intended **Denver**): Shared 5-star/trust copy references CF/Waterloo/BHC on this city hub
- `/dike` (city_hub, intended **Dike**): Shared 5-star/trust copy references CF/Waterloo/BHC on this city hub
- `/dunkerton` (city_hub, intended **Dunkerton**): Shared 5-star/trust copy references CF/Waterloo/BHC on this city hub
- `/elk-run-heights` (city_hub, intended **Elk Run Heights**): Shared 5-star/trust copy references CF/Waterloo/BHC on this city hub
- `/evansdale` (city_hub, intended **Evansdale**): Shared 5-star/trust copy references CF/Waterloo/BHC on this city hub
- `/hudson` (city_hub, intended **Hudson**): Shared 5-star/trust copy references CF/Waterloo/BHC on this city hub
- `/jesup` (city_hub, intended **Jesup**): Shared 5-star/trust copy references CF/Waterloo/BHC on this city hub
- `/la-porte-city` (city_hub, intended **La Porte City**): Shared 5-star/trust copy references CF/Waterloo/BHC on this city hub
- `/parkersburg` (city_hub, intended **Parkersburg**): Shared 5-star/trust copy references CF/Waterloo/BHC on this city hub
- `/waterloo` (city_hub, intended **Waterloo**): Shared 5-star/trust copy references CF/Waterloo/BHC on this city hub
- `/waverly` (city_hub, intended **Waverly**): Shared 5-star/trust copy references CF/Waterloo/BHC on this city hub

## Structural location strategy note
Hardscape services intentionally have **no** `/{city}/{legacy-service}` routes; `getCityServicePageHref` always returns CF ranking URLs. That is a deliberate consolidation, but it creates a primary-location UX/SEO mismatch for Waterloo and other city hubs promoting walls/patios/driveways/water features.
