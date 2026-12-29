import { ApiError } from '@block-apps/api'
import { describe, expect, it, vi } from 'vitest'
import { AccountEmailMismatchError } from '../AccountEmailMismatchError'
import { DeleteOwnAccountUseCase } from '../DeleteOwnAccountUseCase'
import { SignedOutBeforeDeletionError } from '../SignedOutBeforeDeletionError'
import { UnconfirmedAccountDeletionError } from '../UnconfirmedAccountDeletionError'

const EMAIL = 'pessoa@example.com'
const NETWORK_FAILURE = new TypeError('Failed to fetch')
const UNAUTHORIZED = new ApiError(401, 'unauthorized')

function buildUseCase(deletionFailure: unknown, deletionCheck: () => Promise<boolean>) {
  const deleteOwnAccount = vi.fn(async () => {
    if (deletionFailure) throw deletionFailure
  })
  const isAccountDeleted = vi.fn(deletionCheck)
  const userSession = { currentUserEmail: async () => EMAIL, currentUserId: async () => 'user-1' }
  const useCase = new DeleteOwnAccountUseCase({ deleteOwnAccount, isAccountDeleted }, userSession)
  return { useCase, deleteOwnAccount, isAccountDeleted }
}

const failCheck = () => Promise.reject(NETWORK_FAILURE)

describe('DeleteOwnAccountUseCase', () => {
  it('deletes the account when the typed e-mail matches', async () => {
    const { useCase, deleteOwnAccount, isAccountDeleted } = buildUseCase(null, failCheck)
    await useCase.deleteOwnAccount('  Pessoa@Example.com ')
    expect(deleteOwnAccount).toHaveBeenCalledOnce()
    expect(isAccountDeleted).not.toHaveBeenCalled()
  })

  it.each(['', 'outra@example.com'])('never asks for the deletion with %j', async (typedEmail) => {
    const { useCase, deleteOwnAccount } = buildUseCase(null, failCheck)
    await expect(useCase.deleteOwnAccount(typedEmail)).rejects.toThrow(AccountEmailMismatchError)
    expect(deleteOwnAccount).not.toHaveBeenCalled()
  })

  it('asks for nothing when the session ended in another tab', async () => {
    const accountGateway = { deleteOwnAccount: vi.fn(), isAccountDeleted: vi.fn() }
    const signedOut = { currentUserEmail: async () => null, currentUserId: async () => null }
    const useCase = new DeleteOwnAccountUseCase(accountGateway, signedOut)
    await expect(useCase.deleteOwnAccount(EMAIL)).rejects.toThrow(SignedOutBeforeDeletionError)
    expect(accountGateway.deleteOwnAccount).not.toHaveBeenCalled()
  })

  it('takes account-deleted as a finished deletion', async () => {
    const alreadyDeleted = new ApiError(410, 'account deleted', { code: 'account-deleted' })
    await expect(
      buildUseCase(alreadyDeleted, failCheck).useCase.deleteOwnAccount(EMAIL),
    ).resolves.toBeUndefined()
  })

  it.each([NETWORK_FAILURE, UNAUTHORIZED, new ApiError(504, 'timeout')])(
    'finishes when the account is already gone after %s',
    async (failure) => {
      const { useCase, isAccountDeleted } = buildUseCase(failure, async () => true)
      await expect(useCase.deleteOwnAccount(EMAIL)).resolves.toBeUndefined()
      expect(isAccountDeleted).toHaveBeenCalledWith('user-1')
    },
  )

  it.each([
    [NETWORK_FAILURE, failCheck],
    [NETWORK_FAILURE, async () => false],
    [new ApiError(500, 'internal error'), async () => false],
    [UNAUTHORIZED, failCheck],
  ])('does not claim a failure it cannot confirm after %s', async (failure, deletionCheck) => {
    await expect(buildUseCase(failure, deletionCheck).useCase.deleteOwnAccount(EMAIL)).rejects.toThrow(
      UnconfirmedAccountDeletionError,
    )
  })

  it.each([new ApiError(409, 'last admin'), UNAUTHORIZED])('passes on the refusal %s', async (refusal) => {
    const { useCase } = buildUseCase(refusal, async () => false)
    await expect(useCase.deleteOwnAccount(EMAIL)).rejects.toBe(refusal)
  })
})
