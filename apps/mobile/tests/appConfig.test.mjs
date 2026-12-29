import { afterEach, describe, expect, it, vi } from 'vitest'
import buildAppConfig from '../app.config.js'

const STATIC_CONFIG = { name: 'Block Apps', ios: { bundleIdentifier: 'com.example.app' } }

describe('app.config.js', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('links the EAS project when the variable is set', () => {
    vi.stubEnv('EAS_PROJECT_ID', 'project-test')
    const appConfig = buildAppConfig({ config: { ...STATIC_CONFIG, extra: { theme: 'light' } } })

    expect(appConfig.extra).toEqual({ theme: 'light', eas: { projectId: 'project-test' } })
  })

  it('leaves the config without a project when the variable is empty', () => {
    vi.stubEnv('EAS_PROJECT_ID', '')

    expect(buildAppConfig({ config: STATIC_CONFIG }).extra).toBeUndefined()
  })
})
