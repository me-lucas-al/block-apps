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

function buildValidEnvironment() {
  const environment = Object.fromEntries(
    listVariablesRequiredByTheApp().map((name) => [name, 'private-value']),
  )
  return { ...environment, EXPO_PUBLIC_API_URL: 'https://private-value.test' }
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
    const { status, stdout, stderr } = checkVariables(buildValidEnvironment())

    expect(status).toBe(0)
    expect(stdout + stderr).not.toContain('private-value')
  })

  it.each([
    ['EXPO_PUBLIC_API_URL', 'http://private-value.test'],
    ['EXPO_PUBLIC_COGNITO_HOSTED_DOMAIN', 'https://private-value.test'],
  ])('rejects a malformed %s without printing it', (name, malformedText) => {
    const { status, stderr } = checkVariables({ ...buildValidEnvironment(), [name]: malformedText })

    expect(status).toBe(1)
    expect(stderr).toContain(name)
    expect(stderr).not.toContain('private-value')
  })
})
