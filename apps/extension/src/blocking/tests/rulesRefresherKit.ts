import type { BlockRule } from '@block-apps/core'
import { vi } from 'vitest'
import { RulesRefresher } from '../RulesRefresher'

export const remoteRule: BlockRule = {
  id: 'remote',
  targetType: 'site',
  target: 'example.com',
  mode: 'always',
  windows: [],
}

type RefresherOptions = {
  hasSession: boolean
  listFails?: boolean
  applyFails?: boolean
  accountDeleted?: boolean
}

export function createRefresher(options: RefresherOptions) {
  const calls: string[] = []
  const save = vi.fn(async () => {})
  const sync = vi.fn(async () => {
    calls.push('enforce')
  })
  const saveOwnerId = vi.fn(async () => {})
  const releaseRulesIfAccountWasDeleted = vi.fn(async () => {
    calls.push('release')
    return options.accountDeleted ?? false
  })
  const applyDueChanges = vi.fn(async () => {
    calls.push('apply')
    if (options.applyFails) throw new Error('apply failed')
  })
  const list = vi.fn(async () => {
    calls.push('list')
    if (options.listFails) throw new Error('offline')
    return [remoteRule]
  })
  const refresher = new RulesRefresher({
    ruleRepository: { list },
    pendingRuleChanges: { applyDueChanges },
    ruleCache: { load: async () => [], save },
    rulesOwnerStore: { saveOwnerId },
    userSession: { currentUserId: async () => (options.hasSession ? 'user-1' : null) },
    deletedAccountRules: { releaseRulesIfAccountWasDeleted },
    enforcer: { sync },
  })
  return {
    refresher,
    save,
    sync,
    list,
    applyDueChanges,
    calls,
    saveOwnerId,
  }
}
