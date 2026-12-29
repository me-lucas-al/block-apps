import { readCognitoErrorName } from '@block-apps/api'
import { describeAuthFailure } from './describeAuthFailure'

export const WRONG_CREDENTIALS =
  'E-mail ou senha incorretos. Se você errou várias vezes, espere alguns minutos.'
export const SIGN_IN_FAILURE = 'Não foi possível entrar. Tente de novo.'

const WRONG_CREDENTIALS_ERRORS: readonly (string | null)[] = [
  'NotAuthorizedException',
  'UserNotFoundException',
]

export function describeSignInFailure(failure: unknown): string {
  if (WRONG_CREDENTIALS_ERRORS.includes(readCognitoErrorName(failure))) return WRONG_CREDENTIALS
  return describeAuthFailure(failure, SIGN_IN_FAILURE)
}
