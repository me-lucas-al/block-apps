import { ApiError } from '../http/client/ApiError'

export type AccountDeletionState = 'deleted' | 'in-progress'

const STATE_BY_CODE: ReadonlyMap<unknown, AccountDeletionState> = new Map([
  ['account-deleted', 'deleted'],
  ['account-deletion-in-progress', 'in-progress'],
])

export function readAccountDeletionState(failure: unknown): AccountDeletionState | null {
  if (!(failure instanceof ApiError)) return null
  const { details } = failure
  if (typeof details !== 'object' || details === null || !('code' in details)) return null
  return STATE_BY_CODE.get(details.code) ?? null
}
