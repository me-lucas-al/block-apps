import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { emitFontLicensePlugin } from '../../packages/design/vite/emitFontLicensePlugin.ts'

export default defineConfig({
  plugins: [react(), emitFontLicensePlugin()],
  define: { global: 'globalThis' },
  server: { port: 5173, host: true },
  preview: { port: 4173, host: true },
})
