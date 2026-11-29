import type { PendingRuleChange } from '@block-apps/core'
import type { InitializeRuleCountUseCase } from '../../rules/quota/InitializeRuleCountUseCase'
import type { DueChangeApplier } from '../contracts/DueChangeApplier'

export class RuleCountInitializingDueChangeApplier implements DueChangeApplier {
  constructor(
    private readonly dueChangeApplier: DueChangeApplier,
    private readonly initializeRuleCount: InitializeRuleCountUseCase,
  ) {}

  async applyDueChange(userId: string, change: PendingRuleChange): Promise<boolean> {
    if (change.kind === 'delete') {
      await this.initializeRuleCount.initializeRuleCountIfMissing(userId)
    }
    return this.dueChangeApplier.applyDueChange(userId, change)
  }
}
