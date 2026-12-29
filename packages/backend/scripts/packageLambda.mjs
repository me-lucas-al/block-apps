import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'
import { zipSync } from 'fflate'
import { assertBundleLoads } from './assertBundleLoads.mjs'
import { LAMBDA_BUNDLE_OPTIONS } from './lambdaBundleOptions.mjs'

const packageRoot = fileURLToPath(new URL('..', import.meta.url))
const distDirectory = `${packageRoot}dist`
const bundlePath = `${distDirectory}/index.mjs`

mkdirSync(distDirectory, { recursive: true })

await build({
  entryPoints: [`${packageRoot}src/index.ts`],
  outfile: bundlePath,
  ...LAMBDA_BUNDLE_OPTIONS,
})

await assertBundleLoads(bundlePath)

const zipBytes = zipSync(
  {
    'index.mjs': readFileSync(bundlePath),
    'index.mjs.map': readFileSync(`${bundlePath}.map`),
  },
  { mtime: new Date(2000, 0, 1) },
)
writeFileSync(`${distDirectory}/lambda.zip`, zipBytes)
console.log(`lambda.zip: ${zipBytes.length} bytes`)
