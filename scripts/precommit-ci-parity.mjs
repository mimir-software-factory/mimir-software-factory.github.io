#!/usr/bin/env node
/**
 * Local mirror of the CI quality gates that must pass on every commit.
 *
 * Steps:
 *   1. lockfile sync (`npm ci --dry-run`)
 *   2. TypeScript typecheck
 *   3. ESLint
 *   4. unit/component tests with the coverage ratchet
 *
 * Build, artifact tests, browser E2E and Lighthouse run on pre-push and in CI
 * because they are slower. A commit that CI would reject fails here first.
 *
 * Bypass a single gate:
 *   SKIP_PRECOMMIT_CI=1 / SKIP_LOCKFILE=1 / SKIP_TYPECHECK=1 / SKIP_LINT=1 /
 *   SKIP_UNIT=1 git commit ...
 */
import { spawnSync } from 'node:child_process'
import process from 'node:process'

if (process.env.SKIP_PRECOMMIT_CI === '1') {
  console.warn('precommit:ci - skipped (SKIP_PRECOMMIT_CI=1)')
  process.exit(0)
}

const steps = [
  {
    name: 'lockfile sync',
    skip: process.env.SKIP_LOCKFILE === '1',
    command: 'npm',
    args: ['ci', '--dry-run', '--ignore-scripts'],
  },
  {
    name: 'typecheck',
    skip: process.env.SKIP_TYPECHECK === '1',
    command: 'npm',
    args: ['run', 'typecheck'],
  },
  {
    name: 'typecheck:e2e',
    skip: process.env.SKIP_TYPECHECK === '1',
    command: 'npm',
    args: ['run', 'typecheck:e2e'],
  },
  {
    name: 'lint',
    skip: process.env.SKIP_LINT === '1',
    command: 'npm',
    args: ['run', 'lint'],
  },
  {
    name: 'unit tests + coverage',
    skip: process.env.SKIP_UNIT === '1',
    command: 'npm',
    args: ['run', 'test:coverage'],
  },
]

const shell = process.platform === 'win32'
const started = Date.now()

for (const step of steps) {
  if (step.skip) {
    console.warn(`precommit:ci - ${step.name} skipped by environment`)
    continue
  }
  console.log(`precommit:ci - ${step.name}`)
  const result = spawnSync(step.command, step.args, {
    stdio: 'inherit',
    cwd: process.cwd(),
    shell,
  })
  if (result.error) {
    console.error(`precommit:ci - could not run ${step.command}: ${result.error.message}`)
    process.exit(1)
  }
  if (result.status !== 0) {
    console.error(`precommit:ci - ${step.name} failed; fix it before committing`)
    process.exit(result.status ?? 1)
  }
}

const seconds = ((Date.now() - started) / 1000).toFixed(1)
console.log(`precommit:ci - all gates passed in ${seconds}s`)
