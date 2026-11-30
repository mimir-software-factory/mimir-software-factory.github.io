import { defineConfig } from 'vitest/config'
import path from 'node:path'

// Artifact integration tests validate the BUILT static export in `out/`.
// They run in Node (no browser, no jsdom) and require a fresh build:
//   npm run build && npm run test:artifact
//
// Kept separate from vitest.config.ts so `npm test` stays fast and cannot
// silently pass against a stale export.
export default defineConfig({
  test: {
    environment: 'node',
    globals: true,
    testTimeout: 60_000,
    include: ['tests/artifact/**/*.test.mjs'],
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './'),
    },
  },
})
