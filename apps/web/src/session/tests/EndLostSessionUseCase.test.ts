import { ApiError } from '@block-apps/api'
import { describe, expect, it, vi } from 'vitest'
import {
  ACCOUNT_DELETED_NOTICE,
  EndLostSessionUseCase,
  SESSION_EXPIRED_NOTICE,
} from '../EndLostSessionUseCase'

function createUseCase(idToken: string | null, signOut = vi.fn(async () => undefined)) {
  const endLostSession = new EndLostSessionUseCase({ signOut }, { currentIdToken: async () => idToken })
  return { endLostSession, signOut }
}

describe('EndLostSessionUseCase', () => {
  const accountDeleted = new ApiError(410, 'account deleted', { code: 'account-deleted' })

  it('signs out when the account was deleted', async () => {
    const { endLostSession, signOut } = createUseCase('token')

    expect(await endLostSession.endLostSession(accountDeleted)).toBe(ACCOUNT_DELETED_NOTICE)
    expect(signOut).toHaveBeenCalledOnce()
  })

  it('still warns when the server does not revoke the session', async () => {
    const failingSignOut = vi.fn(async () => Promise.reject(new Error('offline')))
    const { endLostSession } = createUseCase('token', failingSignOut)

    expect(await endLostSession.endLostSession(accountDeleted)).toBe(ACCOUNT_DELETED_NOTICE)
  })

  it('explains an expired session only after it was forgotten', async () => {
    const unauthorized = new ApiError(401, 'Unauthorized')

    expect(await createUseCase(null).endLostSession.endLostSession(unauthorized)).toBe(
      SESSION_EXPIRED_NOTICE,
    )
    expect(await createUseCase('token').endLostSession.endLostSession(unauthorized)).toBeNull()
  })

  it.each([
    ['a 410 without the account code', new ApiError(410, 'gone')],
    ['a deletion in progress', new ApiError(409, 'x', { code: 'account-deletion-in-progress' })],
    ['a network failure', new TypeError('Failed to fetch')],
  ])('keeps the session after %s', async (_situation, failure) => {
    const { endLostSession, signOut } = createUseCase('token')

    expect(await endLostSession.endLostSession(failure)).toBeNull()
    expect(signOut).not.toHaveBeenCalled()
  })
})
