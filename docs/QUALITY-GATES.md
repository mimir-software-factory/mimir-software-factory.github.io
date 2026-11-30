# Quality gates

The site uses five layers, each with a different job. Fast checks run on every
commit; slower checks run before a push and in CI.

| Layer | Command | Runtime | Runs in |
|---|---|---|---|
| Types | `npm run typecheck` | ~3 s | pre-commit, CI |
| Lint | `npm run lint` | ~3 s | pre-commit, CI |
| Unit and component (jsdom) | `npm test` | ~3 s | pre-commit (related), CI |
| Coverage ratchet | `npm run test:coverage` | ~5 s | pre-commit, CI |
| Built-artifact contract (Node) | `npm run test:artifact` | ~1 s | pre-push, CI |
| Browser E2E and axe | `npm run test:e2e` | ~30 s | pre-push, CI |
| Secret scan | `npm run security:gitleaks` | ~1 s | pre-commit |
| Supply chain | `npm run security:lockfile` | ~3 s | dependency changes |
| Static SEO/link check | `npm run check:site` | ~1 s | pre-push, CI |
| Lighthouse | `npx @lhci/cli autorun` | ~60 s | CI (non-blocking) |

## Pre-commit

`.husky/pre-commit` runs, in order:

1. `scripts/precommit-prepare.mjs`
   - checks Node 22;
   - frees port 4320 from a leftover static server in this repository;
   - reports whether `out/` is missing or stale.
2. `scripts/security-gitleaks.mjs`
   - downloads gitleaks 8.30.1 once, verifies the published SHA-256, caches it
     under `node_modules/.cache`, and scans the staged diff.
3. `npx lint-staged`
   - `vitest related --run` and `eslint --fix` for staged TS/TSX;
   - `scripts/security-lockfile.mjs` when `package.json` or the lockfile
     changes (`npm audit signatures` plus a high/critical production audit).
4. `scripts/precommit-ci-parity.mjs`
   - `npm ci --dry-run` lockfile sync;
   - typecheck and E2E typecheck;
   - lint;
   - the full unit suite with coverage thresholds.

Typical duration: 12 to 20 seconds.

## Pre-push

`.husky/pre-push` runs the full local gate:

1. preparation with `--e2e` (installs Chromium if missing);
2. a full-repository gitleaks scan;
3. CI parity;
4. a fresh `npm run build`;
5. `npm run check:site`;
6. `npm run test:artifact`;
7. `npm run test:e2e` (Chromium plus mobile and axe).

Typical duration: 60 to 90 seconds. The first run is longer because the
Chromium build and shared libraries may need to be fetched.

## GitHub Actions

`.github/workflows/nextjs.yml` runs on pushes to `main`, pull requests and
manual dispatch:

1. `npm ci`;
2. `npm audit signatures` (advisory, because the attestation lookup can be
   transient on runners) and the blocking
   `npm audit --omit=dev --audit-level=high`;
3. typecheck, E2E typecheck, lint;
4. unit tests with coverage, uploaded as an artifact;
5. `npm run build`;
6. `npm run check:site`;
7. `npm run test:artifact`;
8. Playwright Chromium install (cached) and `npm run test:e2e`;
9. Playwright report uploaded on failure;
10. Lighthouse CI (non-blocking, reports accessibility and SEO budgets);
11. published-size budget check;
12. deploy to GitHub Pages, only on non-PR events.

The same build that is tested is the artifact that is deployed.

## Coverage ratchet

`vitest.config.ts` measures only the core logic and the components with
meaningful behaviour:

- `lib/i18n/**`, `lib/article.ts`, `lib/format.ts`, `lib/schema.ts`,
  `lib/seo.ts`, `lib/site.ts`;
- `components/ui/ButtonLink.tsx`, `components/pages/ResourcesPage.tsx`,
  `components/forms/ContactForm.tsx`.

Thresholds are a floor, not a target: 85% lines, statements and functions, 88%
branches. When you add tests, raise the numbers to the new measured floor.
Never lower a threshold to make a change pass.

## What each layer protects

- **Unit and component:** dictionary parity, route integrity, schema shape,
  metadata helpers, article routing, editorial policy (no prices, no em dashes,
  no empty copy), form validation, download links.
- **Artifact:** the exported `out/` directory. Titles, descriptions, canonical
  URLs, hreflang, JSON-LD, link graph, sitemap, robots policy, resource files,
  page weight, `.nojekyll` and `404.html`.
- **E2E:** real browser behaviour. Navigation, language switching, mobile menu,
  resource downloads, contact validation, and zero serious/critical axe
  violations on eight pages at desktop and mobile widths.
- **Secret scan:** credentials accidentally staged in any file.
- **Supply chain:** registry signatures (advisory in CI, blocking in the
  pre-commit gate for dependency-changing commits) and high or critical
  production advisories.

## Bypass matrix

Use a bypass only when the failure is environmental and documented in the
commit message.

| Variable | Skips | Use when |
|---|---|---|
| `SKIP_GITLEAKS=1` | Secret scan | gitleaks download is unavailable |
| `SKIP_SECURITY_LOCKFILE=1` | Signature and audit gate | Transient registry outage |
| `SKIP_PRECOMMIT_CI=1` | Lockfile, typecheck, lint, unit | Emergency only |
| `SKIP_TYPECHECK=1` | Both typecheck steps | Never in normal work |
| `SKIP_LINT=1` | ESLint | Never in normal work |
| `SKIP_UNIT=1` | Unit and coverage | Emergency only |
| `SKIP_PREPUSH=1` | Entire pre-push hook | Emergency only |
| `SKIP_INTEGRATION=1` | Build, artifact and E2E | Docs-only commits |
| `git commit --no-verify` | All hooks | Never on `main` |

`SECURITY_ENFORCE=1` has the opposite effect: it makes a failed gitleaks
acquisition fatal instead of a warning.

## Adding a test

1. **Unit or component:** `tests/lib/<area>.test.ts` or
   `tests/components/<name>.test.tsx`. Use `@testing-library/react`, import
   `test`/`expect` from `vitest`, and follow `tests/README.md`.
2. **Built output:** `tests/artifact/<name>.test.mjs`. Derive expectations from
   `out/` or the dictionaries, never hard-code counts that content growth
   changes.
3. **User journey:** `tests/e2e/<name>.spec.ts`. Import `test` and `expect`
   from `./support/fixtures`, not from `@playwright/test`.

## Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| `libnspr4.so: cannot open shared object file` | WSL host without Playwright system libraries | `npm run test:e2e` uses `scripts/with-playwright-libs.sh`, which extracts the `.debs` without sudo; run it once |
| `out/ is missing` in artifact tests | No build | `npm run build` |
| Artifact tests pass locally but fail in CI | Stale `out/` | `npm run build` before the tests |
| `npm ci` peer error | Vitest/Vite optional peers under npm 10 | `.npmrc` sets `legacy-peer-deps=true`; do not remove it |
| Coverage threshold fails | New logic without tests | Add tests or raise the measured floor |
| gitleaks checksum mismatch | Upstream release changed | Verify the checksum against the release and update the script |
| E2E server port busy | Interrupted run | `node scripts/precommit-prepare.mjs`, or `E2E_PORT=4321 npm run test:e2e` |
| Lighthouse is slow or flaky | It is non-blocking | Read the report; do not block a deploy on lab variance |

## Manual full run

```bash
npm run verify       # types, lint, unit, build, site checks, artifact
npm run verify:full  # plus browser E2E and axe
```

Run `npm run verify:full` before a release or when changing routing, metadata,
schema, the dictionaries, the contact form or the resource hub.
