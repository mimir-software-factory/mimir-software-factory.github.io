import { defineConfig } from 'vitest/config'
import path from 'node:path'

export default defineConfig({
  esbuild: {
    jsx: 'automatic',
  },
  test: {
    environment: 'jsdom',
    globals: true,
    testTimeout: 15_000,
    setupFiles: ['./tests/setup.ts', './tests/setup/guards.ts'],
    restoreMocks: true,
    clearMocks: true,
    unstubGlobals: true,
    unstubEnvs: true,
    exclude: [
      'node_modules',
      '.next',
      'out',
      '.husky',
      'tests/e2e',
      'tests/artifact',
    ],
    include: ['tests/**/*.{test,spec}.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json-summary', 'html'],
      reportsDirectory: './.coverage',
      include: [
        'lib/i18n/**/*.ts',
        'lib/article.ts',
        'lib/format.ts',
        'lib/survey.ts',
        'lib/schema.ts',
        'lib/seo.ts',
        'lib/site.ts',
        'components/layout/HeaderState.tsx',
        'components/motion/ScrollMotion.tsx',
        'components/ui/ButtonLink.tsx',
        'components/pages/ResourcesPage.tsx',
        'components/forms/ContactForm.tsx',
      ],
      exclude: [
        '**/*.test.{ts,tsx}',
        '**/types.ts',
        '**/*.d.ts',
        'lib/i18n/dictionaries/**',
      ],
      // Ratchet, not aspiration. Raise these as suites are added.
      thresholds: {
        lines: 85,
        statements: 85,
        functions: 85,
        branches: 88,
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './'),
    },
  },
})
