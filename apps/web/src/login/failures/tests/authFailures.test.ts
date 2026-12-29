import { describe, expect, it } from 'vitest'
import { describeAuthFailure, EMAIL_ALREADY_REGISTERED } from '../describeAuthFailure'
import { CHALLENGE_FAILURE, describeChallengeFailure } from '../describeChallengeFailure'
import { describeSignInFailure, SIGN_IN_FAILURE, WRONG_CREDENTIALS } from '../describeSignInFailure'

function buildCognitoFailure(name: string, message = 'English text from Cognito'): Error {
  return Object.assign(new Error(message), { name })
}

describe('auth failure messages', () => {
  it.each([
    ['NotAuthorizedException', 'Incorrect username or password.'],
    ['NotAuthorizedException', 'English text from Cognito'],
    ['UserNotFoundException', 'User does not exist.'],
  ])('gives the same answer to %s (%s), without telling whether the account exists', (name, message) => {
    expect(describeSignInFailure(buildCognitoFailure(name, message))).toBe(WRONG_CREDENTIALS)
  })

  it('tells that there were too many attempts', () => {
    const lockedOut = buildCognitoFailure('NotAuthorizedException', 'Password attempts exceeded')

    expect(describeSignInFailure(lockedOut)).toContain('Muitas tentativas')
  })

  it('explains an incorrect code', () => {
    expect(describeAuthFailure(buildCognitoFailure('CodeMismatchException'), 'fallback')).toContain(
      'Código incorreto',
    )
  })

  it('tells what to do when the e-mail already has an account', () => {
    expect(describeAuthFailure(buildCognitoFailure('UsernameExistsException'), 'fallback')).toBe(
      EMAIL_ALREADY_REGISTERED,
    )
  })

  it('asks to start over when the login challenge expired', () => {
    const expiredChallenge = buildCognitoFailure('NotAuthorizedException', 'Invalid session for the user.')

    expect(describeChallengeFailure(expiredChallenge)).toBe(CHALLENGE_FAILURE)
  })

  it('hides the original text of an unknown failure', () => {
    expect(describeSignInFailure(buildCognitoFailure('SomethingNew'))).toBe(SIGN_IN_FAILURE)
    expect(describeAuthFailure(new Error('No active authentication challenge'), 'fallback')).toBe('fallback')
    expect(describeAuthFailure('not an error', 'fallback')).toBe('fallback')
  })
})
