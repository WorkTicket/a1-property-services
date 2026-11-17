/**
 * Phase 9 regression suite orchestrator.
 *
 * Always runs source-level validators (no build required).
 * When `out/` exists (and not --source-only), also runs postbuild + link health
 * + Playwright smoke against a local static server.
 *
 *   npm run test:phase9
 *   npm run test:phase9 -- --source-only
 */
import { existsSync } from 'node:fs'
import { spawn, spawnSync } from 'node:child_process'
import path from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const sourceOnly = process.argv.includes('--source-only')
const hasOut = existsSync(path.join(ROOT, 'out', 'index.html'))

function run(label, cmd, args) {
  console.log(`\n>>>>>>>> ${label}\n`)
  const result = spawnSync(cmd, args, {
    cwd: ROOT,
    stdio: 'inherit',
    shell: process.platform === 'win32',
    env: process.env,
  })
  if (result.status !== 0) {
    console.error(`\n✗ Failed: ${label} (exit ${result.status ?? 1})`)
    process.exit(result.status ?? 1)
  }
  console.log(`\n✓ ${label}`)
}

async function waitForServer(url, attempts = 40) {
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(url)
      if (res.status) return
    } catch {
      /* retry */
    }
    await sleep(250)
  }
  throw new Error(`Server did not become ready at ${url}`)
}

console.log('Phase 9 regression suite')
console.log(`  source-only: ${sourceOnly}`)
console.log(`  out/ present: ${hasOut}`)

run('validate:location-data', 'npm', ['run', 'validate:location-data'])
run('validate:metadata', 'npm', ['run', 'validate:metadata'])
run('validate:robots', 'npm', ['run', 'validate:robots'])
run('validate:sitemap', 'npm', ['run', 'validate:sitemap'])
run('validate:redirects', 'npm', ['run', 'validate:redirects'])

if (sourceOnly) {
  console.log('\n=== Phase 9 source-only complete ===\n')
  process.exit(0)
}

if (!hasOut) {
  console.error('\n✗ out/ missing. Run `npm run build` (or build:deploy:fast) before full Phase 9.')
  console.error('  Or re-run with --source-only for validators that do not need HTML.\n')
  process.exit(1)
}

run('postbuild:validate', 'npm', ['run', 'postbuild:validate'])
run('link:health', 'npm', ['run', 'link:health'])

const port = process.env.PHASE9_PORT || '4179'
const base = process.env.BASE_URL || `http://127.0.0.1:${port}`
let child = null

if (!process.env.BASE_URL) {
  child = spawn('npx', ['serve', 'out', '-l', port], {
    cwd: ROOT,
    stdio: 'ignore',
    shell: process.platform === 'win32',
    detached: true,
  })
  process.env.BASE_URL = base
  await waitForServer(base)
}

try {
  run('phase9 Playwright smoke', 'node', ['scripts/phase9-regression-smoke.mjs'])
} finally {
  if (child?.pid) {
    try {
      process.kill(-child.pid, 'SIGTERM')
    } catch {
      try {
        child.kill('SIGTERM')
      } catch {
        /* ignore */
      }
    }
  }
}

console.log('\n=== Phase 9 regression suite complete ===\n')
