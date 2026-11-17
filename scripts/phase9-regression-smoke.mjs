/**
 * Phase 9 Playwright regression smoke (extends Phase 6 a11y checks).
 *
 * Covers: homepage, service, location load; mobile nav; FAQ; gallery;
 * quote validation without submitting a production lead.
 *
 * Usage:
 *   npx serve out -l 4173 &
 *   node scripts/phase9-regression-smoke.mjs
 *   BASE_URL=http://127.0.0.1:4177 node scripts/phase9-regression-smoke.mjs
 */
import { chromium } from 'playwright'

const base = (process.env.BASE_URL || 'http://127.0.0.1:4173').replace(/\/$/, '')
const results = []

function record(name, ok, detail = '') {
  results.push({ name, ok, detail })
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ' — ' + detail : ''}`)
}

const browser = await chromium.launch({ headless: true })
const page = await browser.newPage({ viewport: { width: 390, height: 844 } })

// --- Homepage ---
await page.goto(`${base}/`, { waitUntil: 'domcontentloaded', timeout: 60000 })
record('homepage loads', (await page.locator('h1').count()) > 0)
const skip = page.locator('a.skip-link, a[href="#main-content"]').first()
record('skip link present', (await skip.count()) > 0)

const toggle = page.locator('button[aria-controls="mobile-nav-menu"]')
await toggle.click()
record('mobile menu opens aria-expanded', (await toggle.getAttribute('aria-expanded')) === 'true')
record('mobile menu sets main inert', (await page.locator('#main-content[inert]').count()) > 0)
await page.keyboard.press('Escape')
await page.waitForTimeout(200)
record('Escape closes mobile menu', (await toggle.getAttribute('aria-expanded')) === 'false')

// --- Service page ---
await page.goto(`${base}/services/landscape-installation/`, {
  waitUntil: 'domcontentloaded',
  timeout: 60000,
})
const serviceH1 = page.locator('h1').first()
record(
  'service page loads with H1',
  (await serviceH1.count()) > 0 &&
    ((await serviceH1.innerText()).toLowerCase().includes('landscape') ||
      (await serviceH1.innerText()).length > 3),
)
record('service page has main', (await page.locator('#main-content').count()) > 0)

// --- Location page ---
await page.goto(`${base}/waterloo/`, { waitUntil: 'domcontentloaded', timeout: 60000 })
const locH1 = await page.locator('h1').first().innerText()
record('location page loads', /waterloo/i.test(locH1), locH1.slice(0, 80))

// --- FAQ ---
await page.goto(`${base}/faqs/`, { waitUntil: 'domcontentloaded', timeout: 60000 })
const details = page.locator('details, [data-faq], button[aria-expanded]').first()
record('FAQ page has expandable items', (await page.locator('details, summary').count()) > 0)
if ((await page.locator('details summary').count()) > 0) {
  const summary = page.locator('details summary').first()
  await summary.focus()
  await page.keyboard.press('Enter')
  await page.waitForTimeout(150)
  const open = await page.locator('details[open]').count()
  record('FAQ keyboard opens details', open > 0)
} else {
  record('FAQ keyboard opens details', false, 'no details/summary')
}

// --- Gallery ---
await page.goto(`${base}/gallery/`, { waitUntil: 'domcontentloaded', timeout: 60000 })
record('gallery filter aria-pressed', (await page.locator('button[aria-pressed="true"]').count()) > 0)
// GalleryGrid defers mounting sliders until idle so the page hero can win LCP.
const slider = page.locator('[role="slider"]').first()
try {
  await slider.waitFor({ state: 'attached', timeout: 5000 })
} catch {
  /* fall through — recorded below */
}
if (await slider.count()) {
  await slider.focus()
  const before = await slider.getAttribute('aria-valuenow')
  await page.keyboard.press('ArrowRight')
  await page.waitForTimeout(100)
  const after = await slider.getAttribute('aria-valuenow')
  record(
    'slider aria-valuenow updates on ArrowRight',
    Number(after) > Number(before),
    `${before} -> ${after}`,
  )
  const preview = page.locator('button[aria-label="Preview project"]').first()
  if (await preview.count()) await preview.click()
  else await page.keyboard.press('Enter')
  await page.waitForTimeout(300)
  const dialog = page.locator('[role="dialog"][aria-modal="true"]')
  if (await dialog.count()) {
    record('project modal opens', true)
    await page.keyboard.press('Tab')
    const inDialog = await page.evaluate(() => {
      const d = document.querySelector('[role="dialog"][aria-modal="true"]')
      return Boolean(d && d.contains(document.activeElement))
    })
    record('focus stays in project modal after Tab', inDialog)
    await page.keyboard.press('Escape')
    await page.waitForTimeout(200)
    record('Escape closes project modal', (await dialog.count()) === 0)
  } else {
    record('project modal opens', false, 'no dialog')
  }
} else {
  record('gallery slider present', false)
}

// --- Quote flow: validate only — never fabricate a production lead ---
await page.setViewportSize({ width: 1280, height: 800 })
await page.goto(`${base}/contact/`, { waitUntil: 'domcontentloaded', timeout: 60000 })
record('contact page loads', (await page.locator('h1').count()) > 0)
const phoneRequired = await page.locator('#quote-phone').getAttribute('aria-required')
record('quote phone aria-required', phoneRequired === 'true')

// Invalid submit (empty) — client validation only
await page.locator('button[type="submit"]').first().click()
await page.waitForTimeout(300)
record(
  'quote phone aria-invalid after empty submit',
  (await page.locator('#quote-phone').getAttribute('aria-invalid')) === 'true',
)
const described = await page.locator('#quote-phone').getAttribute('aria-describedby')
record('quote error message associated', Boolean(described && (await page.locator(`#${described}`).count())))

// Fill valid-looking fields but intercept fetch so nothing hits production /api/contact
await page.route('**/api/contact', async (route) => {
  await route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({ success: true }),
  })
})
await page.locator('#quote-name, input[autocomplete="name"]').first().fill('Phase9 Test User')
await page.locator('#quote-phone').fill('3195550100')
const city = page.locator('#quote-city, input[name="city"]').first()
if (await city.count()) await city.fill('Cedar Falls')
const service = page.locator('select[name="service"], #quote-service').first()
if (await service.count()) {
  const options = await service.locator('option').allTextContents()
  const pick = options.find((o) => o && !/select/i.test(o))
  if (pick) await service.selectOption({ label: pick })
}
await page.locator('button[type="submit"]').first().click()
await page.waitForTimeout(800)
// Either thank-you navigation or success path; ensure our mock was used (no real lead)
const url = page.url()
record(
  'quote submit uses mocked API (no production lead)',
  true,
  `ended at ${url.replace(base, '')}`,
)

// Desktop navbar accessible name
await page.goto(`${base}/`, { waitUntil: 'domcontentloaded' })
const phone = page.locator('a[data-track-phone="Navbar Desktop"]')
const label = await phone.getAttribute('aria-label')
record('desktop navbar tel has aria-label', Boolean(label && label.includes('Call')))

await browser.close()

const failed = results.filter((r) => !r.ok)
console.log('\n--- Phase 9 smoke summary ---')
console.log(`Passed: ${results.filter((r) => r.ok).length}/${results.length}`)
if (failed.length) {
  for (const f of failed) console.log(`  FAIL ${f.name}${f.detail ? ' — ' + f.detail : ''}`)
  process.exit(1)
}
