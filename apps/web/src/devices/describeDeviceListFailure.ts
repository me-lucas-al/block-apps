import { ApiError, readAccountDeletionState } from '@block-apps/api'
import { SESSION_ENDED_NOTICE } from '../account/sessionEndedNotice'

export const DELETION_NOT_FINISHED =
  'A exclusão desta conta começou e não terminou. Peça de novo em Configurações para concluir.'
export const SERVER_FAILURE = 'O servidor não conseguiu responder. Espere um pouco e tente de novo.'
export const CONNECTION_FAILURE = 'Sem conexão com o servidor. Confira sua internet e tente de novo.'

export function describeDeviceListFailure(failure: unknown): string {
  if (!(failure instanceof ApiError)) return CONNECTION_FAILURE
  if (readAccountDeletionState(failure) === 'in-progress') return DELETION_NOT_FINISHED
  if (failure.status === 401) return SESSION_ENDED_NOTICE
  return SERVER_FAILURE
}
