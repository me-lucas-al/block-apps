import type { PendingRuleChange } from '@block-apps/core'
import type { PendingChangeStore } from '../../../src/cooldown/contracts/PendingChangeStore'
import { NotFoundError } from '../../../src/domain/errors/NotFoundError'
import type { StoredEntry } from '../StoredEntry'
import { userScopedKey } from './userScopedKey'

export class InMemoryPendingChanges implements PendingChangeStore {
  private readonly changes = new Map<string, StoredEntry<PendingRuleChange>>()

  constructor(private readonly ruleExists: (userId: string, ruleId: string) => boolean) {}

  peekEffectiveAt(userId: string, ruleId: string): string | undefined {
    return this.changes.get(userScopedKey(userId, ruleId))?.content.effectiveAt
  }

  discard(userId: string, ruleId: string): void {
    this.changes.delete(userScopedKey(userId, ruleId))
  }

  async listChangesByUser(userId: string): Promise<PendingRuleChange[]> {
    return [...this.changes.values()].filter((entry) => entry.userId === userId).map((entry) => entry.content)
  }

  async findByRuleId(userId: string, ruleId: string): Promise<PendingRuleChange | null> {
    return this.changes.get(userScopedKey(userId, ruleId))?.content ?? null
  }

  async save(userId: string, change: PendingRuleChange): Promise<void> {
    if (!this.ruleExists(userId, change.ruleId)) throw new NotFoundError('rule not found')
    this.changes.set(userScopedKey(userId, change.ruleId), { userId, content: change })
  }

  async cancel(userId: string, ruleId: string): Promise<void> {
    this.discard(userId, ruleId)
  }

  async listDueByUser(userId: string, nowIso: string): Promise<PendingRuleChange[]> {
    return (await this.listChangesByUser(userId))
      .filter((change) => change.effectiveAt <= nowIso)
      .sort((first, second) => first.effectiveAt.localeCompare(second.effectiveAt))
  }

  async listUserIdsWithDueChanges(nowIso: string): Promise<string[]> {
    const dueEntries = [...this.changes.values()].filter((entry) => entry.content.effectiveAt <= nowIso)
    return [...new Set(dueEntries.map((entry) => entry.userId))]
  }
}
