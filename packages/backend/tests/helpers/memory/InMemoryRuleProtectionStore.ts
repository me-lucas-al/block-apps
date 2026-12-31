import type { RuleProtectionRecord } from '../../../src/rule-protection/contracts/RuleProtectionRecord'
import type { RuleProtectionStore } from '../../../src/rule-protection/contracts/RuleProtectionStore'

export class InMemoryRuleProtectionStore implements RuleProtectionStore {
  private readonly records = new Map<string, RuleProtectionRecord>()

  async read(userId: string): Promise<RuleProtectionRecord | null> {
    return this.records.get(userId) ?? null
  }

  async save(userId: string, record: RuleProtectionRecord): Promise<void> {
    this.records.set(userId, record)
  }

  async remove(userId: string): Promise<void> {
    this.records.delete(userId)
  }
}
