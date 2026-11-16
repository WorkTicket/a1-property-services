# Content Review Checklist (Phase 4)

Use before marking a location or service page as “unique local content” or before approving consolidation exceptions.

## Page identity

- [ ] URL city matches intended market (`CITY_MARKET_REGISTRY` tier known)
- [ ] Service slug matches on-page H1 / offer
- [ ] Ranking-consolidated hardscape services still link honestly (CF landing note when needed)

## Service usefulness (required for KEEP/IMPROVE)

- [ ] Clear service name and what the work involves
- [ ] Availability language matches market tier (confirmed / served / case-by-case)
- [ ] Problems solved / process present when service detail data exists
- [ ] Estimate CTA present and working (`#estimate` / phone)
- [ ] No forced empty sections for missing data

## Location relevance (only if factual)

- [ ] County / city naming correct
- [ ] No fabricated neighborhoods
- [ ] No “years serving {city}” unless A1 verified
- [ ] No invented local stats, addresses, or guarantees
- [ ] Exploratory markets say case-by-case (not “we’re the local {city} crew”)

## Evidence

- [ ] Project links resolve to real gallery case studies with matching `citySlug` + `serviceSlug`
- [ ] If no projects: gap note present — **not** filler stories
- [ ] Reviews/widgets are company-true, not city-fabricated quotes

## Copy provenance

- [ ] Authored overrides live in `cityServicePageCopy` and mention the real city
- [ ] Templated pages use `buildCityServicePageContent` — no parallel one-off city-name essays
- [ ] FAQs: service FAQs on templated city×service; city FAQs reserved for hub (or authored pair)
- [ ] Normalized body is **not** expected to be unique across cities unless evidence/authored copy differs

## SEO honesty

- [ ] Title / description / H1 include the route city (Phase 3 binders)
- [ ] `/services/{slug}` meta is not cloned onto city×service pages
- [ ] Canonical self-consistent; no silent noindex without approval

## Before claiming “done unique”

- [ ] At least one of: authored local copy **or** verified local project **or** intentional thin+consolidate plan
- [ ] Gap codes reviewed in `content-gap-report.md`
- [ ] Consolidation recommendation updated if URL should leave IMPROVE → CONSOLIDATE/REDIRECT (approval still required to apply)
