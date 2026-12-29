import { defineConfig } from 'vitest/config'

export default defineConfig({
  esbuild: { jsx: 'automatic' },
  test: {
    environmentMatchGlobs: [['src/**/tests/*.dom.test.{ts,tsx}', 'happy-dom']],
  },
})
