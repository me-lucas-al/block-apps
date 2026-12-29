import { describe, expect, it } from 'vitest'
import { describeAuthFailure } from '../describeAuthFailure'
import { CHALLENGE_FAILURE, describeChallengeFailure } from '../describeChallengeFailure'
import { describeSignInFailure, SIGN_IN_FAILURE, WRONG_CREDENTIALS } from '../describeSignInFailure'

function buildCognitoFailure(name: string): Error {
  return Object.assign(new Error('English text from Cognito'), { name })
}

describe('auth failure messages', () => {
  it.each(['NotAuthorizedException', 'UserNotFoundException'])(
    'gives the same answer to %s, without telling whether the account exists',
    (errorName) => {
      expect(describeSignInFailure(buildCognitoFailure(errorName))).toBe(WRONG_CREDENTIALS)
    },
  )

  it('explains an incorrect code', () => {
    expect(describeAuthFailure(buildCognitoFailure('CodeMismatchException'), 'fallback')).toContain(
      'Código incorreto',
    )
  })

  it('asks to start over when the login challenge expired', () => {
    expect(describeChallengeFailure(buildCognitoFailure('NotAuthorizedException'))).toBe(CHALLENGE_FAILURE)
  })

  it('hides the original text of an unknown failure', () => {
    expect(describeSignInFailure(buildCognitoFailure('SomethingNew'))).toBe(SIGN_IN_FAILURE)
    expect(describeAuthFailure('not an error', 'fallback')).toBe('fallback')
  })
})
