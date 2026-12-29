import { readCognitoErrorName } from '@block-apps/api'

const TOO_MANY_ATTEMPTS = 'Muitas tentativas seguidas. Espere alguns minutos e tente de novo.'

const MESSAGE_BY_ERROR_NAME: ReadonlyMap<string, string> = new Map([
  ['UsernameExistsException', 'Já existe uma conta com este e-mail. Entre ou recupere a senha.'],
  ['InvalidPasswordException', 'A senha precisa de 10 caracteres ou mais, com maiúscula, minúscula e número.'],
  ['CodeMismatchException', 'Código incorreto. Confira e digite de novo.'],
  ['ExpiredCodeException', 'Este código não vale mais. Use um código novo.'],
  ['LimitExceededException', TOO_MANY_ATTEMPTS],
  ['TooManyRequestsException', TOO_MANY_ATTEMPTS],
  ['TooManyFailedAttemptsException', TOO_MANY_ATTEMPTS],
  ['NetworkError', 'Sem conexão com o servidor. Confira sua internet e tente de novo.'],
])

export function describeAuthFailure(failure: unknown, fallbackMessage: string): string {
  const errorName = readCognitoErrorName(failure)
  if (!errorName) return fallbackMessage
  return MESSAGE_BY_ERROR_NAME.get(errorName) ?? fallbackMessage
}
