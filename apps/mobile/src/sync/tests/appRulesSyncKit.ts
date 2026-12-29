import type { BlockRule } from '@block-apps/core'
import { vi } from 'vitest'
import { AppRulesSync } from '../AppRulesSync'

export const appRule: BlockRule = {
  id: 'rule-1',
  targetType: 'app',
  target: 'com.instagram.android',
  mode: 'always',
  windows: [],
}

type SyncOptions = { listFails?: boolean; accountDeleted?: boolean }

export function createSync(userId: string | null, options: SyncOptions = {}) {
  const calls: string[] = []
  const applyRules = vi.fn()
  const saveOwnerId = vi.fn(async () => {})
  const releaseRulesIfAccountWasDeleted = vi.fn(async () => options.accountDeleted ?? false)
  const applyDueChanges = vi.fn(async () => {
    calls.push('apply')
  })
  const list = vi.fn(async () => {
    calls.push('list')
    if (options.listFails) throw new Error('refused')
    return [appRule]
  })
  const sync = new AppRulesSync({
    ruleRepository: { list },
    pendingRuleChanges: { applyDueChanges, listPendingChanges: async () => [] },
    userSession: {
      currentUserId: async () => userId,
      currentUserEmail: async () => (userId ? '  User@Example.com ' : null),
    },
    serverClock: { lastServerTimeIso: () => '2026-11-16T12:00:00.000Z' },
    blocker: { applyRules },
    rulesOwnerStore: { saveOwnerId },
    deletedAccountRules: { releaseRulesIfAccountWasDeleted },
  })
  return {
    sync,
    applyRules,
    list,
    applyDueChanges,
    calls,
    saveOwnerId,
    releaseRulesIfAccountWasDeleted,
  }
}
