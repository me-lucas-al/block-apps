import { readCognitoErrorName } from '../cognito/readCognitoErrorName'
import { describeAuthenticationFailure } from './describeAuthenticationFailure'

const PASSWORD_RESET_FAILURE_MESSAGE =
  'Não foi possível recuperar a senha. Confira os dados e tente de novo.'

const ERRORS_THAT_REVEAL_THE_ACCOUNT: readonly (string | null)[] = [
  'UserNotFoundException',
  'NotAuthorizedException',
  'InvalidParameterException',
]

export function describePasswordResetFailure(failure: unknown): string {
  if (ERRORS_THAT_REVEAL_THE_ACCOUNT.includes(readCognitoErrorName(failure))) {
    return PASSWORD_RESET_FAILURE_MESSAGE
  }
  return describeAuthenticationFailure(failure, PASSWORD_RESET_FAILURE_MESSAGE)
}
