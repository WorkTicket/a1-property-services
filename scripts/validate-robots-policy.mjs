/**
 * Phase 5 — ensure Worker + Next share one robots policy module.
 * Run: node scripts/validate-robots-policy.mjs
 */
import { readFileSync, existsSync } from 'fs'
import path from 'path'
import {
  AI_CRAWLERS,
  ROBOTS_DISALLOW,
  formatRobotsTxt,
  robotsSitemapUrl,
} from '../lib/robots-policy.mjs'

const ROOT = path.resolve('.')
const APEX = 'https://a1pslandscape.com'
let errors = 0

function error(msg) {
  console.error(`  ✗ ${msg}`)
  errors++
}
function ok(msg) {
  console.log(`  ✓ ${msg}`)
}

console.log('\n=== Robots policy validation ===\n')

if (!ROBOTS_DISALLOW.includes('/thank-you')) {
  error('ROBOTS_DISALLOW must include /thank-you')
} else {
  ok('Disallow includes /thank-you')
}

if (!ROBOTS_DISALLOW.includes('/api/')) {
  error('ROBOTS_DISALLOW must include /api/')
} else {
  ok('Disallow includes /api/')
}

const sitemap = robotsSitemapUrl(APEX)
if (sitemap !== `${APEX}/sitemap.xml`) {
  error(`Unexpected sitemap URL: ${sitemap}`)
} else {
  ok(`Sitemap → ${sitemap}`)
}

if (AI_CRAWLERS.length < 10) {
  error('AI crawler allow-list looks truncated')
} else {
  ok(`AI crawlers listed: ${AI_CRAWLERS.length}`)
}

const body = formatRobotsTxt(APEX)
for (const pathRule of ROBOTS_DISALLOW) {
  if (!body.includes(`Disallow: ${pathRule}`)) {
    error(`Formatted robots.txt missing Disallow: ${pathRule}`)
  }
}
if (!body.includes(`Sitemap: ${APEX}/sitemap.xml`)) {
  error('Formatted robots.txt missing apex sitemap line')
} else {
  ok('formatRobotsTxt includes apex sitemap')
}

const workerPath = path.join(ROOT, 'worker/index.js')
const workerSrc = readFileSync(workerPath, 'utf-8')
if (!workerSrc.includes("from '../lib/robots-policy.mjs'")) {
  error('worker/index.js must import lib/robots-policy.mjs')
} else {
  ok('Worker imports shared robots policy')
}
if (workerSrc.includes('const ROBOTS_TXT =')) {
  error('worker/index.js still hardcodes ROBOTS_TXT (drift risk)')
} else {
  ok('Worker no longer hardcodes ROBOTS_TXT')
}

const robotsTs = path.join(ROOT, 'app/robots.ts')
const robotsSrc = readFileSync(robotsTs, 'utf-8')
if (!robotsSrc.includes("from '@/lib/robots-policy.mjs'")) {
  error('app/robots.ts must import lib/robots-policy.mjs')
} else {
  ok('Next robots.ts imports shared policy')
}

const outRobots = path.join(ROOT, 'out/robots.txt')
if (existsSync(outRobots)) {
  const built = readFileSync(outRobots, 'utf-8')
  for (const pathRule of ROBOTS_DISALLOW) {
    if (!built.includes(pathRule)) {
      error(`out/robots.txt missing disallow ${pathRule}`)
    }
  }
  if (!built.includes('Sitemap: https://a1pslandscape.com/sitemap.xml')) {
    error('out/robots.txt missing apex sitemap reference')
  } else {
    ok('Built out/robots.txt matches apex sitemap policy')
  }
} else {
  console.log('  · out/robots.txt not present (skip build artifact check)')
}

console.log('\n--- Summary ---')
console.log(`  Errors: ${errors}\n`)
process.exit(errors > 0 ? 1 : 0)
