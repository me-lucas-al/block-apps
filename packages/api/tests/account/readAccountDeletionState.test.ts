import { describe, expect, it } from 'vitest'
import { readAccountDeletionState } from '../../src/account/readAccountDeletionState'
import { ApiError } from '../../src/http/client/ApiError'

describe('readAccountDeletionState', () => {
  it('reads both states the backend reports', () => {
    const deleted = new ApiError(410, 'account deleted', { code: 'account-deleted' })
    const inProgress = new ApiError(409, 'in progress', { code: 'account-deletion-in-progress' })

    expect(readAccountDeletionState(deleted)).toBe('deleted')
    expect(readAccountDeletionState(inProgress)).toBe('in-progress')
  })

  it.each([
    new ApiError(410, 'gone'),
    new ApiError(409, 'last admin', { error: 'last admin' }),
    new ApiError(401, 'unauthorized', null),
    new TypeError('Failed to fetch'),
    { details: { code: 'account-deleted' } },
  ])('never takes another failure for a deletion', (failure) => {
    expect(readAccountDeletionState(failure)).toBeNull()
  })
})
