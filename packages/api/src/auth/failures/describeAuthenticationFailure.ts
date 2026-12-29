import { CONNECTION_FAILURE_MESSAGE, isConnectionFailure } from '../../http/isConnectionFailure'
import { readCognitoErrorName } from '../cognito/readCognitoErrorName'
import { describeRejectedCredentials, WRONG_CREDENTIALS_MESSAGE } from './describeRejectedCredentials'

const WRONG_CODE_MESSAGE = 'Código incorreto. Confira e tente de novo.'
const TOO_MANY_ATTEMPTS_MESSAGE = 'Muitas tentativas. Espere alguns minutos e tente de novo.'

const MESSAGES_BY_ERROR_NAME: Readonly<Record<string, string>> = {
  UserNotFoundException: WRONG_CREDENTIALS_MESSAGE,
  CodeMismatchException: WRONG_CODE_MESSAGE,
  EnableSoftwareTokenMFAException: WRONG_CODE_MESSAGE,
  ExpiredCodeException: 'Código inválido ou vencido. Peça um novo código.',
  UsernameExistsException: 'Já existe uma conta com esse e-mail.',
  InvalidPasswordException:
    'A senha precisa ter pelo menos 10 caracteres, com letra maiúscula, letra minúscula e número.',
  LimitExceededException: TOO_MANY_ATTEMPTS_MESSAGE,
  TooManyRequestsException: TOO_MANY_ATTEMPTS_MESSAGE,
  TooManyFailedAttemptsException: TOO_MANY_ATTEMPTS_MESSAGE,
  InvalidParameterException: 'Confira os dados digitados e tente de novo.',
  CodeDeliveryFailureException: 'Não foi possível enviar o código. Tente de novo em instantes.',
  NetworkError: CONNECTION_FAILURE_MESSAGE,
}

export function describeAuthenticationFailure(
  failure: unknown,
  fallbackMessage: string,
  wrongCredentialsMessage: string = WRONG_CREDENTIALS_MESSAGE,
): string {
  if (isConnectionFailure(failure)) return CONNECTION_FAILURE_MESSAGE
  const errorName = readCognitoErrorName(failure)
  const failureMessage = failure instanceof Error ? failure.message : ''
  if (errorName === 'NotAuthorizedException') {
    return describeRejectedCredentials(failureMessage, wrongCredentialsMessage) ?? fallbackMessage
  }
  const knownMessage = errorName ? MESSAGES_BY_ERROR_NAME[errorName] : undefined
  if (knownMessage) return knownMessage
  if (errorName?.endsWith('Exception')) return fallbackMessage
  return failureMessage || fallbackMessage
}
