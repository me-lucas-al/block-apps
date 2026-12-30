import { GoogleAccountLinkedError } from './GoogleAccountLinkedError'
import { MissingPendingGoogleSignInError } from './MissingPendingGoogleSignInError'

export type GoogleSignInFailure = {
  readonly title: string
  readonly explanation: string
  readonly retryLabel: string
}

export const LINKED_ACCOUNT_FAILURE: GoogleSignInFailure = {
  title: 'Só mais uma vez',
  explanation:
    'Você já tinha uma conta com este e-mail, e agora o Google está ligado a ela. Entre com o Google de novo para abrir.',
  retryLabel: 'Entrar com o Google',
}

export const MISSING_SIGN_IN_FAILURE: GoogleSignInFailure = {
  title: 'O login não terminou',
  explanation: 'Este login não começou nesta aba ou já foi usado.',
  retryLabel: 'Tentar de novo',
}

export const UNFINISHED_SIGN_IN_FAILURE: GoogleSignInFailure = {
  title: 'O login não terminou',
  explanation: 'Não foi possível entrar com o Google.',
  retryLabel: 'Tentar de novo',
}

export const GOOGLE_START_FAILURE = 'Não foi possível abrir o login do Google. Tente de novo.'

export function describeGoogleSignInFailure(failure: unknown): GoogleSignInFailure {
  if (failure instanceof MissingPendingGoogleSignInError) return MISSING_SIGN_IN_FAILURE
  if (failure instanceof GoogleAccountLinkedError) return LINKED_ACCOUNT_FAILURE
  return UNFINISHED_SIGN_IN_FAILURE
}
