import { readFileSync } from 'node:fs'

type EmittedLicense = { readonly type: 'asset'; readonly fileName: string; readonly source: string }
type LicenseEmitter = { emitFile(license: EmittedLicense): string }

const LICENSE_FILE = new URL('../fonts/OFL.txt', import.meta.url)

export function emitFontLicensePlugin() {
  return {
    name: 'emit-font-license',
    generateBundle(this: LicenseEmitter) {
      this.emitFile({
        type: 'asset',
        fileName: 'assets/familjen-grotesk-OFL.txt',
        source: readFileSync(LICENSE_FILE, 'utf8'),
      })
    },
  }
}
