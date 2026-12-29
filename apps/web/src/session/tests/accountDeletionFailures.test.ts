import { ApiError } from '@block-apps/api'
import { describe, expect, it } from 'vitest'
import { isAccountDeletedFailure, isDeletionInProgressFailure } from '../accountDeletionFailures'

const deleted = new ApiError(410, 'account deleted', { code: 'account-deleted' })
const inProgress = new ApiError(409, 'in progress', { code: 'account-deletion-in-progress' })

describe('account deletion failures', () => {
  it('tells a finished deletion from one in progress', () => {
    expect(isAccountDeletedFailure(deleted)).toBe(true)
    expect(isAccountDeletedFailure(inProgress)).toBe(false)
    expect(isDeletionInProgressFailure(inProgress)).toBe(true)
    expect(isDeletionInProgressFailure(deleted)).toBe(false)
  })

  it.each([
    new ApiError(410, 'gone'),
    new ApiError(409, 'last admin', { error: 'last admin' }),
    new ApiError(401, 'unauthorized', null),
    new TypeError('Failed to fetch'),
    { status: 410, details: { code: 'account-deleted' } },
  ])('never takes another failure for a deletion', (failure) => {
    expect(isAccountDeletedFailure(failure)).toBe(false)
    expect(isDeletionInProgressFailure(failure)).toBe(false)
  })
})
