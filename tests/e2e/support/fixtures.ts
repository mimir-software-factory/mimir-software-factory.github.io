// Shared E2E fixtures. Import test/expect from this module so the console
// guard and accessibility helper apply to every spec.
import { test as base, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const KNOWN_CONSOLE_NOISE: RegExp[] = [
  /Download the React DevTools/,
  /ResizeObserver loop completed with undelivered notifications/,
]

interface Fixtures {
  allowedConsoleErrors: RegExp[]
  consoleGuard: void
  makeAxeBuilder: () => AxeBuilder
}

export const test = base.extend<Fixtures>({
  // Set per test/describe when a failure is deliberate (for example, the
  // custom 404 page, which Chromium reports as a console error).
  allowedConsoleErrors: [[], { option: true }],

  makeAxeBuilder: async ({ page }, provide) => {
    await provide(() =>
      new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']),
    )
  },

  // Auto fixture: fail a test on any unexpected page error or console error.
  consoleGuard: [
    async ({ page, allowedConsoleErrors }, provide) => {
      const problems: string[] = []
      page.on('pageerror', (error) => {
        problems.push(`pageerror: ${error.message}`)
      })
      page.on('console', (message) => {
        if (message.type() !== 'error') return
        const text = message.text()
        if (KNOWN_CONSOLE_NOISE.some((pattern) => pattern.test(text))) return
        if (allowedConsoleErrors.some((pattern) => pattern.test(text))) return
        // Static export client navigation may request a pruned RSC payload;
        // Next falls back to a document navigation.
        if (/\.txt\?_rsc=/.test(text)) return
        problems.push(`console.error: ${text}`)
      })

      await provide()

      expect(problems, `Unexpected browser errors:\n${problems.join('\n')}`).toEqual([])
    },
    { auto: true },
  ],
})

export { expect }
