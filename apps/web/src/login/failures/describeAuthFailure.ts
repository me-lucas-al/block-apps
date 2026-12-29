import { describeAuthenticationFailure, readCognitoErrorName } from '@block-apps/api'

export const EMAIL_ALREADY_REGISTERED =
  'Já existe uma conta com este e-mail. Entre ou recupere a senha.'

export function describeAuthFailure(
  failure: unknown,
  fallbackMessage: string,
  wrongCredentialsMessage?: string,
): string {
  if (readCognitoErrorName(failure) === 'UsernameExistsException') return EMAIL_ALREADY_REGISTERED
  const explanation = describeAuthenticationFailure(failure, fallbackMessage, wrongCredentialsMessage)
  const repeatsTechnicalText = failure instanceof Error && explanation === failure.message
  return repeatsTechnicalText ? fallbackMessage : explanation
}
