# Phase 6 — UX, Mobile & Accessibility

**Status:** Complete (targeted fixes; no redesign)  
**Branch:** `cursor/phase-6-ux-accessibility-3916`  
**Depends on:** Phase 5 head (`cursor/phase-5-linking-sitemap-3916` / PR #7)  
**Objective target:** WCAG 2.2 AA — **progress toward**, not a full compliance claim

## Viewports exercised

| Viewport | Size | Method |
| -------- | ---- | ------ |
| Mobile | 390×844 | Playwright smoke + source review |
| Desktop | 1280×800 | Playwright smoke + source review |
| Tablet / mid | Source review of `lg`/`xl` breakpoints (navbar tel, mega chevrons) | Manual code review |

Full visual QA on every tablet breakpoint in a device lab was **not** run in this environment.

## Tests run

| Test | Result |
| ---- | ------ |
| `tsc --noEmit` | Pass |
| `eslint` | Pass (0 errors; 4 pre-existing `no-img-element` warnings) |
| Playwright smoke `scripts/phase6-a11y-smoke.mjs` against `out/` | **13/13 pass** |
| Fabricated production leads | **Not sent** — form validation only (client-side invalid submit) |

### Smoke coverage (automated)

1. Skip link present  
2. Mobile menu `aria-expanded` open  
3. Mobile menu marks `#main-content` `inert`  
4. Escape closes mobile menu  
5. Quote `aria-required` on phone  
6. Quote `aria-invalid` + `aria-describedby` after failed submit  
7. Associated error message id  
8. Gallery filter `aria-pressed`  
9. Before/after slider `aria-valuenow` updates on ArrowRight  
10. Project modal opens  
11. Focus remains inside modal after Tab  
12. Escape closes modal  
13. Desktop navbar `tel:` has accessible name  

## Findings → corrections

| Severity | Finding | Correction |
| -------- | ------- | ---------- |
| High | Quote field errors not associated with inputs | `aria-invalid`, `aria-describedby`, `aria-required`; focus first invalid field (`QuoteForm.tsx`) |
| High | Before/after `aria-valuenow` hard-coded at 50 | Live `aria-valuenow` / `aria-valuetext` from position (`BeforeAfterSlider.tsx`) |
| High | Project modal lacked focus move/trap/return | Focus close control; Tab cycle; restore opener; `inert` on main/footer (`ProjectModal.tsx`) |
| High | Desktop navbar `tel:` icon-only at `lg`–`xl` unnamed | `aria-label={Call …}` (`Navbar.tsx`) |
| Medium | Mobile nav dialog background not inert | `inert` on main + footer while open |
| Medium | Mega menu chevron hit target small | `h-11 w-11` |
| Medium | Compact Preview under 44px | `min-h-11 min-w-11` |
| Medium | Gallery chips lacked selected state for AT | `type="button"` + `aria-pressed` |
| Medium | Cookie banner dialog keyboard incomplete | `aria-modal`, initial focus, Escape=reject, light Tab trap |
| Medium | Footer links thin tap targets | `min-h-11` on footer + service-area links |
| Low | FAQ summary focus ring | `focus-visible` outline on `<summary>` |
| Low | Decorative icons in EstimateSection | `aria-hidden` |

## Preserved (not defects / not redesigned)

- Native FAQ `<details>`/`<summary>` pattern  
- Sticky CTA bar sizing / `inert` when hidden  
- Navbar mega-menu architecture (not replaced)  
- Form layout, CTAs, galleries visual design  

## Unresolved / limits (honest)

1. **Not a full WCAG 2.2 AA audit** — no complete axe/WAVE suite across all 400+ pages; no VoiceOver/TalkBack session recorded.  
2. **Tablet matrix** not exhaustively exercised on hardware.  
3. **Cookie banner** Escape currently rejects non-essential cookies (product choice); no “dismiss without choice” path.  
4. **QuoteForm** field ids remain mostly static (one form per page today).  
5. **jsx-a11y lint** still silent on runtime ARIA behavior — rely on smoke + review.  
6. Pre-existing `@next/next/no-img-element` warnings unchanged (Phase 0 / performance track).

## Gate status

| Check | Result |
| ----- | ------ |
| Typecheck | Pass |
| Lint (errors) | Pass |
| Playwright a11y smoke | 13/13 |
| Redesign / nav library swap | Not done (intentional) |
| Phase 7 | Not started |

## Deliverable path

`docs/audits/a1-remediation/PHASE-6-UX-ACCESSIBILITY.md` (this file)  
Smoke helper: `scripts/phase6-a11y-smoke.mjs` (requires `out/` + Playwright Chromium).
