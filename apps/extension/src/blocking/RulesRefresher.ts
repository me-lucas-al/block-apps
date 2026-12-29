import type {
  BlockRuleRepository,
  PendingRuleChangeRepository,
  ReleaseDeletedAccountRulesUseCase,
  RulesOwnerStore,
  UserSession,
} from '@block-apps/api'
import type { RuleCache } from '../ports/data/RuleCache'

export type BlockingEnforcer = {
  sync(): Promise<void>
}

export type RulesRefresherDependencies = {
  readonly ruleRepository: Pick<BlockRuleRepository, 'list'>
  readonly pendingRuleChanges: Pick<PendingRuleChangeRepository, 'applyDueChanges'>
  readonly ruleCache: RuleCache
  readonly rulesOwnerStore: Pick<RulesOwnerStore, 'saveOwnerId'>
  readonly userSession: Pick<UserSession, 'currentUserId'>
  readonly deletedAccountRules: Pick<
    ReleaseDeletedAccountRulesUseCase,
    'releaseRulesIfAccountWasDeleted'
  >
  readonly enforcer: BlockingEnforcer
}

export class RulesRefresher {
  constructor(private readonly dependencies: RulesRefresherDependencies) {}

  async refresh(): Promise<void> {
    const { userSession, deletedAccountRules, enforcer } = this.dependencies
    try {
      const userId = await userSession.currentUserId()
      if (userId) await this.downloadRulesOf(userId)
      else await deletedAccountRules.releaseRulesIfAccountWasDeleted()
    } finally {
      await enforcer.sync()
    }
  }

  private async downloadRulesOf(userId: string): Promise<void> {
    const { ruleRepository, pendingRuleChanges, ruleCache, rulesOwnerStore } = this.dependencies
    try {
      await pendingRuleChanges.applyDueChanges().catch(() => undefined)
      const rules = await ruleRepository.list()
      await rulesOwnerStore.saveOwnerId(userId)
      await ruleCache.save(rules)
    } catch (downloadFailure) {
      if (!(await this.releaseRulesAfterRefusal())) throw downloadFailure
    }
  }

  private releaseRulesAfterRefusal(): Promise<boolean> {
    return this.dependencies.deletedAccountRules
      .releaseRulesIfAccountWasDeleted()
      .catch(() => false)
  }
}
