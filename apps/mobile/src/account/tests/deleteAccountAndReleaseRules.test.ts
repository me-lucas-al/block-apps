import { describe, expect, it, vi } from 'vitest'
import { deleteAccountAndReleaseRules } from '../deleteAccountAndReleaseRules'

describe('deleteAccountAndReleaseRules', () => {
  it('releases the rules right after the account is deleted', async () => {
    const outcome = await deleteAccountAndReleaseRules({ deleteOwnAccount: async () => {} }, async () => {})
    expect(outcome).toBe('released')
  })

  it('does not report a failed deletion when only the release failed', async () => {
    const syncRules = vi.fn().mockRejectedValue(new Error('offline'))
    const outcome = await deleteAccountAndReleaseRules({ deleteOwnAccount: async () => {} }, syncRules)
    expect(outcome).toBe('pending')
  })

  it('leaves the rules alone when the account could not be deleted', async () => {
    const syncRules = vi.fn()
    const deleteOwnAccount = vi.fn().mockRejectedValue(new Error('refused'))
    await expect(deleteAccountAndReleaseRules({ deleteOwnAccount }, syncRules)).rejects.toThrow('refused')
    expect(syncRules).not.toHaveBeenCalled()
  })
})
