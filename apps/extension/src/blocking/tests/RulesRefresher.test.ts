import { describe, expect, it } from 'vitest'
import { createRefresher, remoteRule } from './rulesRefresherKit'

describe('RulesRefresher', () => {
  it('applies due changes, caches remote rules and enforces them', async () => {
    const { refresher, save, sync, calls } = createRefresher({ hasSession: true })
    await refresher.refresh()
    expect(calls).toEqual(['apply', 'list', 'enforce'])
    expect(save).toHaveBeenCalledWith([remoteRule])
    expect(sync).toHaveBeenCalledOnce()
  })

  it('remembers whose rules are cached', async () => {
    const { refresher, saveOwnerId } = createRefresher({ hasSession: true })
    await refresher.refresh()
    expect(saveOwnerId).toHaveBeenCalledWith('user-1')
  })

  it('checks for a deleted account when signed out, before enforcing', async () => {
    const { refresher, calls } = createRefresher({ hasSession: false })
    await refresher.refresh()
    expect(calls).toEqual(['release', 'enforce'])
  })

  it('treats a refused download as finished when the account was deleted', async () => {
    const { refresher, sync } = createRefresher({ hasSession: true, listFails: true, accountDeleted: true })
    await expect(refresher.refresh()).resolves.toBeUndefined()
    expect(sync).toHaveBeenCalledOnce()
  })

  it('still loads the rules when applying due changes fails', async () => {
    const { refresher, save, sync } = createRefresher({ hasSession: true, applyFails: true })
    await refresher.refresh()
    expect(save).toHaveBeenCalledWith([remoteRule])
    expect(sync).toHaveBeenCalledOnce()
  })

  it('keeps cached rules and still enforces when signed out', async () => {
    const { refresher, save, list, applyDueChanges, sync } = createRefresher({ hasSession: false })
    await refresher.refresh()
    expect(applyDueChanges).not.toHaveBeenCalled()
    expect(list).not.toHaveBeenCalled()
    expect(save).not.toHaveBeenCalled()
    expect(sync).toHaveBeenCalledOnce()
  })

  it('still enforces cached rules when the server is unreachable', async () => {
    const { refresher, save, sync } = createRefresher({ hasSession: true, listFails: true })
    await expect(refresher.refresh()).rejects.toThrow('offline')
    expect(save).not.toHaveBeenCalled()
    expect(sync).toHaveBeenCalledOnce()
  })
})
