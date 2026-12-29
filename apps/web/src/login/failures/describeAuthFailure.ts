import { describeAuthenticationFailure, readCognitoErrorName } from '@block-apps/api'
import { hideTechnicalText } from './hideTechnicalText'

export const EMAIL_ALREADY_REGISTERED =
  'Já existe uma conta com este e-mail. Entre ou recupere a senha.'

export function describeAuthFailure(failure: unknown, fallbackMessage: string): string {
  if (readCognitoErrorName(failure) === 'UsernameExistsException') return EMAIL_ALREADY_REGISTERED
  return hideTechnicalText(
    failure,
    describeAuthenticationFailure(failure, fallbackMessage),
    fallbackMessage,
  )
}
