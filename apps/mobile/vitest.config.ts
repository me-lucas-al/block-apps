import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  esbuild: { jsx: 'automatic' },
  resolve: {
    alias: {
      '@expo/vector-icons': fileURLToPath(
        new URL('./tests/helpers/vectorIconsStub.tsx', import.meta.url),
      ),
    },
  },
  test: {
    environmentMatchGlobs: [['src/**/tests/*.dom.test.{ts,tsx}', 'happy-dom']],
  },
})
