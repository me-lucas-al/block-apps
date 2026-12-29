import type { BlockRuleRepository, PendingRuleChangeRepository } from '@block-apps/api'
import type { BlockRule, PendingRuleChange } from '@block-apps/core'

export type RulesOverview = {
  readonly rules: readonly BlockRule[]
  readonly pendingChanges: readonly PendingRuleChange[]
  readonly loadedAt: Date
}

export class LoadRulesOverviewUseCase {
  constructor(
    private readonly ruleRepository: Pick<BlockRuleRepository, 'list'>,
    private readonly pendingRuleChanges: Pick<
      PendingRuleChangeRepository,
      'applyDueChanges' | 'listPendingChanges'
    >,
  ) {}

  async loadRulesOverview(): Promise<RulesOverview> {
    await this.pendingRuleChanges.applyDueChanges().catch(() => undefined)
    const [rules, pendingChanges] = await Promise.all([
      this.ruleRepository.list(),
      this.pendingRuleChanges.listPendingChanges(),
    ])
    return { rules, pendingChanges, loadedAt: new Date() }
  }
}
