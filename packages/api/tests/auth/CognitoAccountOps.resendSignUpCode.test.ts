import { CognitoUser } from 'amazon-cognito-identity-js'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { CognitoAccountOps } from '../../src/auth/cognito/CognitoAccountOps'

const ACCOUNT_OPS = new CognitoAccountOps({ userPoolId: 'sa-east-1_pool', clientId: 'client' })

describe('CognitoAccountOps.resendSignUpCode', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('asks Cognito for another code', async () => {
    const resendCode = vi
      .spyOn(CognitoUser.prototype, 'resendConfirmationCode')
      .mockImplementation((onCodeSent) => onCodeSent(undefined, 'SUCCESS'))

    await ACCOUNT_OPS.resendSignUpCode('person@example.com')

    expect(resendCode).toHaveBeenCalledOnce()
  })

  it('forwards the failure', async () => {
    const limitFailure = new Error('Attempt limit exceeded')
    vi.spyOn(CognitoUser.prototype, 'resendConfirmationCode').mockImplementation((onCodeSent) =>
      onCodeSent(limitFailure),
    )

    await expect(ACCOUNT_OPS.resendSignUpCode('person@example.com')).rejects.toBe(limitFailure)
  })
})
