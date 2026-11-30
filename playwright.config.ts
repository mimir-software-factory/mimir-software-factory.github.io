import { defineConfig, devices } from '@playwright/test'

// E2E tests run against the BUILT static export in `out/`, served by a local
// static server that mirrors GitHub Pages (trailing-slash redirects, 404.html
// fallback). The build must exist first:
//   npm run build && npm run test:e2e

const PORT = Number(process.env.E2E_PORT || 4320)
const BASE_URL = process.env.E2E_BASE_URL || `http://127.0.0.1:${PORT}`
const EXTERNAL_SERVER = Boolean(process.env.E2E_BASE_URL)

export default defineConfig({
  testDir: './tests/e2e',
  outputDir: './test-results',
  timeout: 30_000,
  expect: { timeout: 7_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  reporter: process.env.CI
    ? [
        ['github'],
        ['html', { outputFolder: 'playwright-report', open: 'never' }],
      ]
    : [['list'], ['html', { outputFolder: 'playwright-report', open: 'on-failure' }]],
  use: {
    baseURL: BASE_URL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'off',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'mobile-chrome',
      testMatch: ['**/mobile-nav.spec.ts', '**/accessibility.spec.ts'],
      use: { ...devices['Pixel 7'] },
    },
  ],
  webServer: EXTERNAL_SERVER
    ? undefined
    : {
        command: `node tests/support/static-server.mjs out ${PORT}`,
        url: `${BASE_URL}/`,
        reuseExistingServer: process.env.E2E_REUSE_SERVER === '1',
        timeout: 30_000,
      },
})
