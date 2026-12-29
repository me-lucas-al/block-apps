import type {
  BlockRuleRepository,
  PendingRuleChangeRepository,
  ReleaseDeletedAccountRulesUseCase,
  RulesOwnerStore,
  ServerClock,
  UserSession,
} from '@block-apps/api'
import type { BlockRule, PendingRuleChange } from '@block-apps/core'
import type { BlockerPort } from '../ports/blocker/BlockerPort'

export type AppRulesSyncDependencies = {
  readonly ruleRepository: Pick<BlockRuleRepository, 'list'>
  readonly pendingRuleChanges: Pick<
    PendingRuleChangeRepository,
    'applyDueChanges' | 'listPendingChanges'
  >
  readonly userSession: Pick<UserSession, 'currentUserId' | 'currentUserEmail'>
  readonly serverClock: ServerClock
  readonly blocker: Pick<BlockerPort, 'applyRules'>
  readonly rulesOwnerStore: Pick<RulesOwnerStore, 'saveOwnerId'>
  readonly deletedAccountRules: Pick<
    ReleaseDeletedAccountRulesUseCase,
    'releaseRulesIfAccountWasDeleted'
  >
}

export class AppRulesSync {
  constructor(private readonly dependencies: AppRulesSyncDependencies) {}

  async push(
    rules: readonly BlockRule[],
    pendingChanges: readonly PendingRuleChange[],
    accountId: string,
  ): Promise<void> {
    const { blocker, serverClock, userSession, rulesOwnerStore } = this.dependencies
    const accountEmail = await userSession.currentUserEmail().catch(() => null)
    await blocker.applyRules({
      rules,
      pendingChanges,
      accountId,
      legacyAccountId: accountEmail?.trim().toLowerCase() ?? null,
      serverNowIso: serverClock.lastServerTimeIso(),
    })
    await rulesOwnerStore.saveOwnerId(accountId)
  }

  async sync(): Promise<void> {
    const { userSession, deletedAccountRules } = this.dependencies
    const accountId = await userSession.currentUserId()
    if (!accountId) {
      await deletedAccountRules.releaseRulesIfAccountWasDeleted()
      return
    }
    try {
      await this.downloadAndPushRulesOf(accountId)
    } catch (syncFailure) {
      if (!(await this.releaseRulesAfterRefusal())) throw syncFailure
    }
  }

  private releaseRulesAfterRefusal(): Promise<boolean> {
    return this.dependencies.deletedAccountRules
      .releaseRulesIfAccountWasDeleted()
      .catch(() => false)
  }

  private async downloadAndPushRulesOf(accountId: string): Promise<void> {
    const { ruleRepository, pendingRuleChanges } = this.dependencies
    await pendingRuleChanges.applyDueChanges().catch(() => undefined)
    const rules = await ruleRepository.list()
    const pendingChanges = await pendingRuleChanges.listPendingChanges()
    await this.push(rules, pendingChanges, accountId)
  }
}
