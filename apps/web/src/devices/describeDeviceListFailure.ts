import { ApiError } from '@block-apps/api'
import { isDeletionInProgressFailure } from '../session/accountDeletionFailures'

export const DELETION_NOT_FINISHED =
  'A exclusão desta conta começou e não terminou. Peça de novo em Configurações para concluir.'
export const SESSION_ENDED = 'Sua sessão terminou. Entre de novo para continuar.'
export const SERVER_FAILURE = 'O servidor não conseguiu responder. Espere um pouco e tente de novo.'
export const CONNECTION_FAILURE = 'Sem conexão com o servidor. Confira sua internet e tente de novo.'

export function describeDeviceListFailure(failure: unknown): string {
  if (!(failure instanceof ApiError)) return CONNECTION_FAILURE
  if (isDeletionInProgressFailure(failure)) return DELETION_NOT_FINISHED
  if (failure.status === 401) return SESSION_ENDED
  return SERVER_FAILURE
}
