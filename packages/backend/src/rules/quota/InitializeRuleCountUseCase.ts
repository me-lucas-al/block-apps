import type { BlockRuleStore } from '../contracts/BlockRuleStore'
import type { RuleCountStore } from '../contracts/RuleCountStore'

export class InitializeRuleCountUseCase {
  constructor(
    private readonly blockRuleStore: BlockRuleStore,
    private readonly ruleCountStore: RuleCountStore,
  ) {}

  async initializeRuleCountIfMissing(userId: string): Promise<void> {
    if ((await this.ruleCountStore.readRuleCount(userId)) !== null) return
    const storedRules = await this.blockRuleStore.listRulesByUser(userId)
    await this.ruleCountStore.initializeRuleCount(userId, storedRules.length)
  }
}
