import { ApiError, describeAccountDeletionFailure } from '@block-apps/api'
import { AccountEmailMismatchError } from './AccountEmailMismatchError'
import { SignedOutBeforeDeletionError } from './SignedOutBeforeDeletionError'
import { UnconfirmedAccountDeletionError } from './UnconfirmedAccountDeletionError'

export const EMAIL_MISMATCH = 'Este não é o e-mail desta conta. Digite o endereço que aparece acima.'
export const UNCONFIRMED_DELETION =
  'Não deu para confirmar se a conta foi excluída. Confira sua internet, espere um pouco e peça de novo: repetir não causa problema.'
export const DELETION_WITHOUT_SESSION =
  'Sua sessão terminou e a conta não foi excluída. Entre de novo e repita a exclusão.'
export const DELETION_UNFINISHED =
  'Sua sessão terminou antes de a exclusão ser concluída. Entre de novo e repita. Se o login não funcionar mais, a exclusão ficou pela metade: fale com o suporte.'
export const DELETION_REFUSED = 'A conta não foi excluída. Espere um pouco e tente de novo.'

export function describeDeletionFailure(failure: unknown): string {
  if (failure instanceof AccountEmailMismatchError) return EMAIL_MISMATCH
  if (failure instanceof SignedOutBeforeDeletionError) return DELETION_WITHOUT_SESSION
  if (failure instanceof UnconfirmedAccountDeletionError) return UNCONFIRMED_DELETION
  if (!(failure instanceof ApiError)) return UNCONFIRMED_DELETION
  if (failure.status === 401) return DELETION_UNFINISHED
  if (failure.status === 409) return describeAccountDeletionFailure(failure)
  return DELETION_REFUSED
}
