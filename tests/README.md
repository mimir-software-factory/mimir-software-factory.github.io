# Test suite conventions

Five layers, each with a different job.

| Layer | Command | Runs in |
|---|---|---|
| Unit and component (jsdom) | `npm test` | pre-commit (related), CI |
| Coverage gate | `npm run test:coverage` | pre-commit, CI |
| Built-artifact contract | `npm run test:artifact` | pre-push, CI |
| Browser E2E and axe | `npm run test:e2e` | pre-push, CI |
| Static site check | `npm run check:site` | pre-push, CI |

## Rules

- **Determinism first.** No real network, no real clock and no real randomness
  in unit tests. Stub `fetch` and timers.
- **Console output is a failure.** `tests/setup/guards.ts` fails a test on any
  unexpected `console.error` or `console.warn`. Add a narrow allowlist pattern
  with a comment only when the message is expected.
- **No skipped tests without a reason.** Artifact tests fail hard when `out/`
  is missing; they never silently skip.
- **E2E imports** `test` and `expect` from `tests/e2e/support/fixtures.ts`, not
  from `@playwright/test`, so the console guard and axe helper apply.
- **Locators:** prefer `getByRole`, `getByLabelText` or `getByTestId`. Use
  `exact: true` when a string could be ambiguous.
- **No `waitForTimeout`.** Wait on user-visible state with web-first
  assertions.
- **Accessibility:** serious and critical axe violations are a zero budget on
  the covered pages.
- **Downloads:** use Playwright's `download` event and also request the file
  directly to assert its content type and body.

## Adding a test

1. Unit or component: `tests/lib/<area>.test.ts` or
   `tests/components/<name>.test.tsx`.
2. Built output: `tests/artifact/<name>.test.mjs`, using
   `tests/artifact/support/helpers.mjs`.
3. User journey: `tests/e2e/<name>.spec.ts`, using
   `tests/e2e/support/fixtures.ts`.

Run the narrowest layer while iterating:

```bash
npm test -- tests/lib/routes.test.ts
npm run test:artifact
npm run test:e2e -- tests/e2e/smoke.spec.ts
```

Run `npm run verify:full` before a release.

## Artifact helpers

`tests/artifact/support/helpers.mjs` encodes the GitHub Pages contract:

- `/pt/recursos/` resolves to `out/pt/recursos/index.html`;
- a path without a trailing slash that maps to a directory is a host redirect,
  and the link graph reports it;
- `/404.html` is the custom not-found document;
- JSON-LD blocks and visible text are parsed without a DOM dependency.

## Browser helpers

`tests/support/static-server.mjs` serves `out/` with the same trailing-slash
and 404 semantics as GitHub Pages. Playwright starts it automatically, and
`npm start` runs it on port 4320 for manual checks after `npm run build`. Do not
replace it with `npx serve`: that introduces unpinned code and different URL
behaviour, so the suite would test a contract the site is not deployed under.
