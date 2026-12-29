import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { readAccountConfig } from '../readAccountConfig'

describe('readAccountConfig', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_API_URL', 'https://api.test')
    vi.stubEnv('VITE_COGNITO_USER_POOL_ID', 'pool-test')
    vi.stubEnv('VITE_COGNITO_CLIENT_ID', 'client-test')
    vi.stubEnv('VITE_COGNITO_HOSTED_DOMAIN', 'auth.test')
  })

  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('reads every setting from the environment', () => {
    expect(readAccountConfig()).toEqual({
      apiUrl: 'https://api.test',
      cognitoUserPoolId: 'pool-test',
      cognitoClientId: 'client-test',
      cognitoHostedDomain: 'auth.test',
    })
  })

  it('keeps password sign in available without a hosted domain', () => {
    vi.stubEnv('VITE_COGNITO_HOSTED_DOMAIN', '')

    expect(readAccountConfig()?.cognitoHostedDomain).toBeNull()
  })

  it.each(['VITE_API_URL', 'VITE_COGNITO_USER_POOL_ID', 'VITE_COGNITO_CLIENT_ID'])(
    'has no account configuration without %s',
    (variableName) => {
      vi.stubEnv(variableName, '')

      expect(readAccountConfig()).toBeNull()
    },
  )
})
