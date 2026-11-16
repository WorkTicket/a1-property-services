/**
 * Phase 2 — source-of-truth validation for location/service architecture.
 * Run: npx tsx scripts/validate-location-service-data.ts
 * (npm run validate:location-data)
 */
import {
  formatArchitectureIssues,
  validateLocationServiceArchitecture,
} from '../lib/location-service-registry'

const issues = validateLocationServiceArchitecture()
const errors = issues.filter((i) => i.severity === 'error')
const warnings = issues.filter((i) => i.severity === 'warning')

console.log('\n=== Location / service architecture validation ===\n')
if (issues.length === 0) {
  console.log('  ✓ No issues\n')
  process.exit(0)
}

for (const issue of issues) {
  const tag = issue.severity === 'error' ? '✗' : '⚠'
  console.log(`  ${tag} [${issue.code}] ${issue.message}${issue.path ? ` (${issue.path})` : ''}`)
}

console.log('\n--- Summary ---')
console.log(`  Errors:   ${errors.length}`)
console.log(`  Warnings: ${warnings.length}`)
console.log('')

if (errors.length > 0) {
  console.error(formatArchitectureIssues(errors))
  process.exit(1)
}

process.exit(0)
