import { ApiError } from '@block-apps/api'
import { readFailureCode } from './readFailureCode'

export function isAccountDeletedFailure(failure: unknown): boolean {
  if (!(failure instanceof ApiError) || failure.status !== 410) return false
  return readFailureCode(failure) === 'account-deleted'
}

export function isDeletionInProgressFailure(failure: unknown): boolean {
  if (!(failure instanceof ApiError)) return false
  return readFailureCode(failure) === 'account-deletion-in-progress'
}
