import { describe, expect, it, vi } from 'vitest'
import { ReleaseDeletedAccountRulesUseCase } from '../../src/account/ReleaseDeletedAccountRulesUseCase'

type Scenario = {
  readonly ownerId: string | null
  readonly signedInUserId: string | null
  readonly isAccountDeleted: (userId: string) => Promise<boolean>
}

function buildRelease({ ownerId, signedInUserId, isAccountDeleted }: Scenario) {
  const clearLocalRules = vi.fn(async () => {})
  const clearOwnerId = vi.fn(async () => {})
  const signOut = vi.fn(async () => {})
  const release = new ReleaseDeletedAccountRulesUseCase({
    rulesOwnerStore: { loadOwnerId: async () => ownerId, saveOwnerId: async () => {}, clearOwnerId },
    accountGateway: { isAccountDeleted },
    userSession: { currentUserId: async () => signedInUserId },
    authenticator: { signOut },
    clearLocalRules,
  })
  return { release, clearLocalRules, clearOwnerId, signOut }
}

describe('ReleaseDeletedAccountRulesUseCase', () => {
  it('clears the rules after the session is gone, once the server confirms the deletion', async () => {
    const { release, clearLocalRules, clearOwnerId, signOut } = buildRelease({
      ownerId: 'owner',
      signedInUserId: null,
      isAccountDeleted: async (userId) => userId === 'owner',
    })
    expect(await release.releaseRulesIfAccountWasDeleted()).toBe(true)
    expect(clearLocalRules).toHaveBeenCalledWith('owner')
    expect(clearOwnerId).toHaveBeenCalledOnce()
    expect(signOut).not.toHaveBeenCalled()
  })

  it('keeps the rules of an account that still exists', async () => {
    const { release, clearLocalRules } = buildRelease({
      ownerId: 'owner',
      signedInUserId: null,
      isAccountDeleted: async () => false,
    })
    expect(await release.releaseRulesIfAccountWasDeleted()).toBe(false)
    expect(clearLocalRules).not.toHaveBeenCalled()
  })

  it('keeps the rules when the server cannot be asked', async () => {
    const { release, clearLocalRules } = buildRelease({
      ownerId: 'owner',
      signedInUserId: null,
      isAccountDeleted: async () => {
        throw new Error('offline')
      },
    })
    await expect(release.releaseRulesIfAccountWasDeleted()).rejects.toThrow('offline')
    expect(clearLocalRules).not.toHaveBeenCalled()
  })

  it('ends the session of the deleted account', async () => {
    const { release, signOut } = buildRelease({
      ownerId: 'owner',
      signedInUserId: 'owner',
      isAccountDeleted: async () => true,
    })
    await release.releaseRulesIfAccountWasDeleted()
    expect(signOut).toHaveBeenCalledOnce()
  })

  it('keeps another account signed in', async () => {
    const { release, clearLocalRules, signOut } = buildRelease({
      ownerId: 'owner',
      signedInUserId: 'someone-else',
      isAccountDeleted: async (userId) => userId === 'owner',
    })
    await release.releaseRulesIfAccountWasDeleted()
    expect(clearLocalRules).toHaveBeenCalledWith('owner')
    expect(signOut).not.toHaveBeenCalled()
  })

  it('ends the session of a deleted user without touching the rules of another owner', async () => {
    const { release, clearLocalRules, signOut } = buildRelease({
      ownerId: 'owner',
      signedInUserId: 'someone-else',
      isAccountDeleted: async (userId) => userId === 'someone-else',
    })
    expect(await release.releaseRulesIfAccountWasDeleted()).toBe(true)
    expect(clearLocalRules).not.toHaveBeenCalled()
    expect(signOut).toHaveBeenCalledOnce()
  })

  it('asks nothing when the device has no owner and no session', async () => {
    const isAccountDeleted = vi.fn(async () => true)
    const { release } = buildRelease({ ownerId: null, signedInUserId: null, isAccountDeleted })
    expect(await release.releaseRulesIfAccountWasDeleted()).toBe(false)
    expect(isAccountDeleted).not.toHaveBeenCalled()
  })
})
