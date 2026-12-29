import { ApiError } from '@block-apps/api'
import { describe, expect, it, vi } from 'vitest'
import { EndLostSessionUseCase, SESSION_EXPIRED_NOTICE } from '../EndLostSessionUseCase'

function createUseCase(idToken: string | null) {
  const leaveDeletedAccount = vi.fn(async () => undefined)
  const reloadSession = vi.fn(async () => undefined)
  const endLostSession = new EndLostSessionUseCase({
    leaveDeletedAccount: { leaveDeletedAccount },
    userSession: { currentIdToken: async () => idToken },
    reloadSession,
  })
  return { endLostSession, leaveDeletedAccount, reloadSession }
}

describe('EndLostSessionUseCase', () => {
  it('leaves the account when it was deleted, with no login notice', async () => {
    const { endLostSession, leaveDeletedAccount } = createUseCase('token')
    const accountDeleted = new ApiError(410, 'account deleted', { code: 'account-deleted' })

    expect(await endLostSession.endLostSession(accountDeleted)).toBeNull()
    expect(leaveDeletedAccount).toHaveBeenCalledOnce()
  })

  it.each([new ApiError(401, 'Unauthorized'), new Error('Sessão expirada')])(
    'explains an expired session only after it was forgotten: %s',
    async (failure) => {
      const forgotten = createUseCase(null)

      expect(await forgotten.endLostSession.endLostSession(failure)).toBe(SESSION_EXPIRED_NOTICE)
      expect(forgotten.reloadSession).toHaveBeenCalledOnce()
      expect(await createUseCase('token').endLostSession.endLostSession(failure)).toBeNull()
    },
  )

  it.each([
    ['a 410 without the account code', new ApiError(410, 'gone')],
    ['a deletion in progress', new ApiError(409, 'x', { code: 'account-deletion-in-progress' })],
    ['a network failure', new TypeError('Failed to fetch')],
  ])('keeps the session after %s', async (_situation, failure) => {
    const { endLostSession, leaveDeletedAccount } = createUseCase('token')

    expect(await endLostSession.endLostSession(failure)).toBeNull()
    expect(leaveDeletedAccount).not.toHaveBeenCalled()
  })
})
