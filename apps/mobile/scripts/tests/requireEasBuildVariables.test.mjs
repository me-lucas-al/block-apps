import { spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const SCRIPT_PATH = fileURLToPath(new URL('../requireEasBuildVariables.mjs', import.meta.url))
const MOBILE_CONFIG_PATH = fileURLToPath(
  new URL('../../src/adapters/readMobileConfig.ts', import.meta.url),
)

function listVariablesRequiredByTheApp() {
  const mobileConfigSource = readFileSync(MOBILE_CONFIG_PATH, 'utf8')
  const requiredNames = mobileConfigSource.matchAll(/requireConfigValue\(\s*'(EXPO_PUBLIC_\w+)'/g)
  return [...requiredNames].map(([, name]) => name)
}

function checkVariables(environment) {
  return spawnSync(process.execPath, [SCRIPT_PATH], { env: environment, encoding: 'utf8' })
}

describe('requireEasBuildVariables', () => {
  it('names every variable the app requires when none is set', () => {
    const { status, stderr } = checkVariables({})
    const reportedNames = [...stderr.matchAll(/EXPO_PUBLIC_\w+/g)].map(([name]) => name)

    expect(status).toBe(1)
    expect(reportedNames.length).toBeGreaterThan(0)
    expect(reportedNames).toEqual(listVariablesRequiredByTheApp())
  })

  it('passes without printing any value when all are set', () => {
    const environment = Object.fromEntries(
      listVariablesRequiredByTheApp().map((name) => [name, 'private-value']),
    )
    const { status, stdout, stderr } = checkVariables(environment)

    expect(status).toBe(0)
    expect(stdout + stderr).not.toContain('private-value')
  })
})
