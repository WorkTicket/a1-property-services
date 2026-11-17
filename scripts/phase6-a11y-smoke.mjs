import { chromium } from 'playwright'

const base = 'http://127.0.0.1:4173'
const results = []

function record(name, ok, detail = '') {
  results.push({ name, ok, detail })
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ' — ' + detail : ''}`)
}

const browser = await chromium.launch({ headless: true })
const page = await browser.newPage({ viewport: { width: 390, height: 844 } })

await page.goto(base + '/', { waitUntil: 'domcontentloaded' })

// Skip link present
const skip = await page.locator('a.skip-link, a[href="#main-content"]').first()
record('skip link present', await skip.count() > 0)

// Mobile menu open/close + aria-expanded
const toggle = page.locator('button[aria-controls="mobile-nav-menu"]')
await toggle.click()
const expanded = await toggle.getAttribute('aria-expanded')
record('mobile menu opens aria-expanded', expanded === 'true')
const mainInert = await page.locator('#main-content[inert]').count()
record('mobile menu sets main inert', mainInert > 0)
await page.keyboard.press('Escape')
await page.waitForTimeout(200)
const closed = await toggle.getAttribute('aria-expanded')
record('Escape closes mobile menu', closed === 'false')

// Quote form a11y attrs
await page.goto(base + '/contact', { waitUntil: 'domcontentloaded' })
await page.setViewportSize({ width: 1280, height: 800 })
const name = page.locator('#' + (await page.locator('input[autocomplete="name"]').first().getAttribute('id')))
const required = await page.locator('#quote-phone').getAttribute('aria-required')
record('quote phone aria-required', required === 'true')
await page.locator('button[type="submit"]').first().click()
await page.waitForTimeout(300)
const invalid = await page.locator('#quote-phone').getAttribute('aria-invalid')
const described = await page.locator('#quote-phone').getAttribute('aria-describedby')
record('quote phone aria-invalid after submit', invalid === 'true', `describedby=${described}`)
const errVisible = described ? await page.locator('#' + described).count() : 0
record('quote error message associated', errVisible > 0)

// Gallery filter + slider
await page.goto(base + '/gallery', { waitUntil: 'domcontentloaded' })
const pressed = await page.locator('button[aria-pressed="true"]').count()
record('gallery filter aria-pressed', pressed > 0)
const slider = page.locator('[role="slider"]').first()
if (await slider.count()) {
  await slider.focus()
  const before = await slider.getAttribute('aria-valuenow')
  await page.keyboard.press('ArrowRight')
  await page.waitForTimeout(100)
  const after = await slider.getAttribute('aria-valuenow')
  record('slider aria-valuenow updates on ArrowRight', Number(after) > Number(before), `${before} -> ${after}`)
  await page.keyboard.press('Enter')
  await page.waitForTimeout(300)
  const dialog = page.locator('[role="dialog"][aria-modal="true"]')
  // may open project modal via Preview or Enter onActivate - if not, click Preview
  if ((await dialog.count()) === 0) {
    const preview = page.locator('button[aria-label="Preview project"]').first()
    if (await preview.count()) await preview.click()
    await page.waitForTimeout(300)
  }
  if (await dialog.count()) {
    record('project modal opens', true)
    await page.keyboard.press('Tab')
    const inDialog = await page.evaluate(() => {
      const d = document.querySelector('[role="dialog"][aria-modal="true"]')
      return d && d.contains(document.activeElement)
    })
    record('focus stays in project modal after Tab', Boolean(inDialog))
    await page.keyboard.press('Escape')
    await page.waitForTimeout(200)
    record('Escape closes project modal', (await dialog.count()) === 0)
  } else {
    record('project modal opens', false, 'no dialog found')
  }
} else {
  record('slider present', false)
}

// Desktop navbar phone name
await page.setViewportSize({ width: 1280, height: 800 })
await page.goto(base + '/', { waitUntil: 'domcontentloaded' })
const phone = page.locator('a[data-track-phone="Navbar Desktop"]')
const label = await phone.getAttribute('aria-label')
record('desktop navbar tel has aria-label', Boolean(label && label.includes('Call')))

await browser.close()
const failed = results.filter(r => !r.ok)
console.log('\n--- Summary ---')
console.log(`Passed: ${results.filter(r => r.ok).length}/${results.length}`)
if (failed.length) process.exit(1)
