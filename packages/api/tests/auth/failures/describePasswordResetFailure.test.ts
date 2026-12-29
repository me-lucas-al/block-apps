import { describe, expect, it } from 'vitest'
import { describePasswordResetFailure } from '../../../src/auth/failures/describePasswordResetFailure'

const NEUTRAL_MESSAGE = 'Não foi possível recuperar a senha. Confira os dados e tente de novo.'

function cognitoFailure(name: string): Error {
  return Object.assign(new Error('raw english message'), { name, code: name })
}

describe('describePasswordResetFailure', () => {
  it.each([
    'UserNotFoundException',
    'NotAuthorizedException',
    'InvalidParameterException',
    'SomethingNewException',
  ])('answers %s with the same neutral message', (errorName) => {
    expect(describePasswordResetFailure(cognitoFailure(errorName))).toBe(NEUTRAL_MESSAGE)
  })

  it('still explains a wrong code', () => {
    expect(describePasswordResetFailure(cognitoFailure('CodeMismatchException'))).toBe(
      'Código incorreto. Confira e tente de novo.',
    )
  })
})
