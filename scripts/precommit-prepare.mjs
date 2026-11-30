#!/usr/bin/env node
/**
 * Pre-commit preparation ("pre-flight").
 *
 * Runs before the slow gates so environment problems are found in seconds:
 *   1. checks the Node version required by package.json;
 *   2. frees port 4320 from a leftover static server started by this repo;
 *   3. reports whether out/ is missing or stale (pre-push rebuilds anyway);
 *   4. with --e2e, installs the Chromium build if Playwright has none.
 *
 * It never changes what the gates test and always exits 0 in normal mode.
 * Use `--doctor` to report problems with a non-zero exit.
 *
 * Usage:
 *   node scripts/precommit-prepare.mjs          # hook / manual
 *   node scripts/precommit-prepare.mjs --e2e    # before browser tests
 *   node scripts/precommit-prepare.mjs --doctor # report and fail
 */
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import process from 'node:process'

const ROOT = process.cwd()
const DOCTOR = process.argv.includes('--doctor')
const WITH_E2E = process.argv.includes('--e2e')
const E2E_PORT = Number(process.env.E2E_PORT || 4320)
const BUILD_INPUTS = ['app', 'components', 'lib', 'public', 'next.config.ts', 'package.json']
const problems = []

function log(message) {
  console.log(`${DOCTOR ? 'doctor' : 'prepare'}: ${message}`)
}

function problem(message) {
  problems.push(message)
  log(message)
}

function nodeVersion() {
  const [major] = process.versions.node.split('.').map(Number)
  if (major !== 22) {
    problem(`Node ${process.versions.node} found; this project targets Node 22 (see .node-version)`)
  } else {
    log(`Node ${process.versions.node}`)
  }
}

function alive(pid) {
  try {
    process.kill(pid, 0)
    return true
  } catch {
    return false
  }
}

function freePort() {
  if (process.env.E2E_BASE_URL) {
    log('external E2E server configured; not touching the local port')
    return
  }
  if (os.platform() !== 'linux') return

  let entries
  try {
    entries = fs.readdirSync('/proc', { withFileTypes: true })
  } catch {
    return
  }

  const stale = []
  for (const entry of entries) {
    const pid = Number(entry.name)
    if (!Number.isInteger(pid) || pid === process.pid) continue
    try {
      const cmdline = fs.readFileSync(path.join('/proc', entry.name, 'cmdline'), 'utf8').replace(/\0/g, ' ')
      if (!cmdline.includes('static-server.mjs')) continue
      const tokens = cmdline.split(/\s+/)
      const index = tokens.findIndex((token) => token.endsWith('static-server.mjs'))
      if (index < 0 || tokens[index + 1] !== 'out' || tokens[index + 2] !== String(E2E_PORT)) {
        continue
      }
      const cwd = fs.readlinkSync(path.join('/proc', entry.name, 'cwd'))
      if (cwd === ROOT || cwd.startsWith(ROOT + path.sep)) stale.push(pid)
    } catch {
      // Vanished process or permission error.
    }
  }

  if (stale.length === 0) return
  for (const pid of stale) {
    try {
      process.kill(pid, 'SIGTERM')
    } catch {
      // Already gone.
    }
  }
  const deadline = Date.now() + 2000
  while (Date.now() < deadline && stale.some(alive)) {
    // Bounded wait; usually sub-100ms.
  }
  for (const pid of stale) {
    if (alive(pid)) {
      try {
        process.kill(pid, 'SIGKILL')
      } catch {
        // Race with exit.
      }
    }
  }
  log(`freed :${E2E_PORT} from ${stale.length} leftover static server(s)`)
}

function newestMtime(dir) {
  let newest = 0
  if (!fs.existsSync(dir)) return newest
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) newest = Math.max(newest, newestMtime(full))
    else newest = Math.max(newest, fs.statSync(full).mtimeMs)
  }
  return newest
}

function reportBuild() {
  const index = path.join(ROOT, 'out', 'index.html')
  if (!fs.existsSync(index)) {
    log('out/ is missing; pre-push and CI will build it')
    return
  }
  const builtAt = fs.statSync(index).mtimeMs
  const sourceAt = Math.max(
    ...BUILD_INPUTS.map((entry) => {
      const full = path.join(ROOT, entry)
      if (!fs.existsSync(full)) return 0
      return fs.statSync(full).isDirectory() ? newestMtime(full) : fs.statSync(full).mtimeMs
    }),
  )
  if (sourceAt > builtAt) {
    log('out/ is stale; pre-push rebuilds it before artifact and browser tests')
  } else {
    log('out/ is up to date')
  }
}

function ensurePlaywright() {
  if (!WITH_E2E) return
  const cache = path.join(os.homedir(), '.cache', 'ms-playwright')
  const installed =
    fs.existsSync(cache) &&
    fs.readdirSync(cache).some((entry) => entry.startsWith('chromium-'))
  if (installed) {
    log('Playwright Chromium is installed')
    return
  }
  log('installing Playwright Chromium (one-off)')
  const result = spawnSync('npx', ['playwright', 'install', 'chromium'], {
    stdio: 'inherit',
    cwd: ROOT,
    shell: true,
  })
  if (result.status !== 0) problem('could not install Playwright Chromium')
}

nodeVersion()
freePort()
reportBuild()
ensurePlaywright()

if (DOCTOR && problems.length > 0) process.exit(1)
