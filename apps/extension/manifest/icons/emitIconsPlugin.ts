import { readFileSync } from 'node:fs'
import type { Plugin } from 'vite'
import { EXTENSION_ICONS } from './extensionIcons'

export function emitIconsPlugin(): Plugin {
  return {
    name: 'emit-extension-icons',
    generateBundle() {
      for (const iconPath of Object.values(EXTENSION_ICONS)) {
        this.emitFile({
          type: 'asset',
          fileName: iconPath,
          source: readFileSync(new URL(`../../${iconPath}`, import.meta.url)),
        })
      }
    },
  }
}
