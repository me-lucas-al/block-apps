import { describe, expect, it } from 'vitest'
import { appRule, createSync } from './appRulesSyncKit'

describe('AppRulesSync', () => {
  it('applies due changes first, then hands the rules to the blocker', async () => {
    const { sync, applyRules, calls } = createSync('user-sub-1')
    await sync.sync()
    expect(calls).toEqual(['apply', 'list'])
    expect(applyRules).toHaveBeenCalledWith({
      rules: [appRule],
      pendingChanges: [],
      accountId: 'user-sub-1',
      legacyAccountId: 'user@example.com',
      serverNowIso: '2026-11-16T12:00:00.000Z',
    })
  })

  it('remembers the owner only after the device accepted the rules', async () => {
    const { sync, applyRules, saveOwnerId } = createSync('user-sub-1')
    applyRules.mockRejectedValueOnce(new Error('another account owns the rules'))
    await expect(sync.sync()).rejects.toThrow('another account')
    expect(saveOwnerId).not.toHaveBeenCalled()
    await sync.sync()
    expect(saveOwnerId).toHaveBeenCalledWith('user-sub-1')
  })

  it('checks for a deleted account when signed out', async () => {
    const { sync, releaseRulesIfAccountWasDeleted } = createSync(null)
    await sync.sync()
    expect(releaseRulesIfAccountWasDeleted).toHaveBeenCalledOnce()
  })

  it('finishes without an error when the refusal came from a deleted account', async () => {
    const { sync } = createSync('user-sub-1', { listFails: true, accountDeleted: true })
    await expect(sync.sync()).resolves.toBeUndefined()
  })

  it('reports the failure when the account still exists', async () => {
    const { sync } = createSync('user-sub-1', { listFails: true })
    await expect(sync.sync()).rejects.toThrow('refused')
  })

  it('keeps blocker rules untouched when signed out', async () => {
    const { sync, applyRules, list, applyDueChanges } = createSync(null)
    await sync.sync()
    expect(applyDueChanges).not.toHaveBeenCalled()
    expect(list).not.toHaveBeenCalled()
    expect(applyRules).not.toHaveBeenCalled()
  })

  it('pushes rules that were already loaded without reading them again', async () => {
    const { sync, applyRules, list } = createSync('user-sub-1')
    await sync.push([appRule], [], 'user-sub-1')
    expect(applyRules).toHaveBeenCalledWith({
      rules: [appRule],
      pendingChanges: [],
      accountId: 'user-sub-1',
      legacyAccountId: 'user@example.com',
      serverNowIso: '2026-11-16T12:00:00.000Z',
    })
    expect(list).not.toHaveBeenCalled()
  })
})
