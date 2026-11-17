/**
 * Phase 10 — production-readiness verify wrapper.
 *
 * Runs the existing SoT validators, typecheck, lint, optional full Phase 9 suite,
 * and optionally a production build. Does **not** deploy.
 *
 * Usage:
 *   npm run verify                 # source validators + typecheck + lint + phase9 source
 *   npm run verify -- --full       # also build:deploy:fast + full test:phase9 + npm audit
 *   npm run verify -- --source-only
 */
import { spawnSync } from 'node:child_process'
import { existsSync, writeFileSync, mkdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const full = process.argv.includes('--full')
const sourceOnly = process.argv.includes('--source-only')
const reportDir = path.join(ROOT, 'reports')
const reportPath = path.join(reportDir, 'phase10-verify-results.txt')

const steps = []
const lines = []

function log(msg) {
  console.log(msg)
  lines.push(msg)
}

function run(label, cmd, args) {
  log(`\n======== ${label} ========`)
  const result = spawnSync(cmd, args, {
    cwd: ROOT,
    stdio: 'inherit',
    shell: process.platform === 'win32',
    env: process.env,
  })
  const status = result.status ?? 1
  const ok = status === 0
  steps.push({ label, ok, status })
  log(`RESULT ${label}: ${ok ? 'PASS' : `FAIL (exit ${status})`}`)
  return ok
}

log(`Phase 10 verify — ${new Date().toISOString()}`)
log(`cwd=${ROOT}`)
log(`mode=${sourceOnly ? 'source-only' : full ? 'full' : 'default'}`)

let failed = 0
if (!run('typecheck', 'npx', ['tsc', '--noEmit'])) failed++
if (!run('eslint', 'npx', ['eslint', '.'])) failed++
if (!run('test:phase9:source', 'npm', ['run', 'test:phase9:source'])) failed++

if (!sourceOnly && full) {
  if (!run('build:deploy:fast', 'npm', ['run', 'build:deploy:fast'])) failed++
  if (!run('test:phase9', 'npm', ['run', 'test:phase9'])) failed++
  if (!run('npm audit', 'npm', ['audit'])) failed++
} else if (!sourceOnly && existsSync(path.join(ROOT, 'out', 'index.html'))) {
  if (!run('test:phase9', 'npm', ['run', 'test:phase9'])) failed++
} else if (!sourceOnly && !full) {
  log('\n(out/ missing — skip full Phase 9 HTML suite; pass --full to build)')
}

log(`\nTOTAL_FAILS=${failed}`)
for (const s of steps) {
  log(`  ${s.ok ? '✓' : '✗'} ${s.label}`)
}

if (!existsSync(reportDir)) mkdirSync(reportDir, { recursive: true })
writeFileSync(reportPath, `${lines.join('\n')}\n`, 'utf8')
log(`\nWrote ${path.relative(ROOT, reportPath)}`)

process.exit(failed > 0 ? 1 : 0)
