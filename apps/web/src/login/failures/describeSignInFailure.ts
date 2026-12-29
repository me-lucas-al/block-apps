import { readCognitoErrorName } from '@block-apps/api'
import { describeAuthFailure } from './describeAuthFailure'

export const WRONG_CREDENTIALS =
  'E-mail ou senha incorretos. Se você errou várias vezes, espere alguns minutos.'
export const SIGN_IN_FAILURE = 'Não foi possível entrar. Tente de novo.'

export function describeSignInFailure(failure: unknown): string {
  const errorName = readCognitoErrorName(failure)
  if (errorName === 'UserNotFoundException') return WRONG_CREDENTIALS
  if (errorName === 'NotAuthorizedException') {
    return describeAuthFailure(failure, WRONG_CREDENTIALS, WRONG_CREDENTIALS)
  }
  return describeAuthFailure(failure, SIGN_IN_FAILURE)
}
