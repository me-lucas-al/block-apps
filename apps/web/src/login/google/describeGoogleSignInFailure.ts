import { MissingPendingGoogleSignInError } from './MissingPendingGoogleSignInError'

const LINKED_ACCOUNT_MARKER = 'GOOGLE_ACCOUNT_LINKED_PLEASE_SIGN_IN'

export const LINKED_ACCOUNT_NOTICE =
  'Seu login do Google foi ligado à conta que você já tinha com este e-mail. Volte e entre com o Google mais uma vez.'
export const MISSING_SIGN_IN_NOTICE =
  'Este login não começou nesta aba ou já foi usado. Volte e entre de novo.'
export const GOOGLE_SIGN_IN_FAILURE = 'Não foi possível entrar com o Google. Volte e tente de novo.'
export const GOOGLE_START_FAILURE = 'Não foi possível abrir o login do Google. Tente de novo.'

export function describeGoogleSignInFailure(failure: unknown): string {
  if (failure instanceof MissingPendingGoogleSignInError) return MISSING_SIGN_IN_NOTICE
  if (failure instanceof Error && failure.message.includes(LINKED_ACCOUNT_MARKER)) {
    return LINKED_ACCOUNT_NOTICE
  }
  return GOOGLE_SIGN_IN_FAILURE
}
