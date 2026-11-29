import type { RuleCountStore } from '../../../src/rules/contracts/RuleCountStore'

export class InMemoryRuleCounters implements RuleCountStore {
  private readonly ruleCountByUser = new Map<string, number>()

  async readRuleCount(userId: string): Promise<number | null> {
    return this.ruleCountByUser.get(userId) ?? null
  }

  async initializeRuleCount(userId: string, ruleCount: number): Promise<void> {
    if (this.ruleCountByUser.has(userId)) return
    this.ruleCountByUser.set(userId, ruleCount)
  }

  takeSlotBelow(userId: string, maxRules: number): boolean {
    const currentCount = this.ruleCountByUser.get(userId)
    if (currentCount === undefined || currentCount >= maxRules) return false
    this.ruleCountByUser.set(userId, currentCount + 1)
    return true
  }

  releaseSlot(userId: string): boolean {
    const currentCount = this.ruleCountByUser.get(userId)
    if (currentCount === undefined) return false
    this.ruleCountByUser.set(userId, currentCount - 1)
    return true
  }
}
