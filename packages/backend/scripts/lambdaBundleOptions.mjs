const REQUIRE_FOR_COMMONJS_DEPENDENCIES =
  "import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);"

export const LAMBDA_BUNDLE_OPTIONS = {
  bundle: true,
  minify: true,
  platform: 'node',
  target: 'node24',
  format: 'esm',
  external: ['@aws-sdk/*'],
  legalComments: 'none',
  sourcemap: 'linked',
  banner: { js: REQUIRE_FOR_COMMONJS_DEPENDENCIES },
}
