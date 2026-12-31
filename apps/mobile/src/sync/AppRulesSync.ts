import type {
  BlockGroupRepository,
  BlockRuleRepository,
  PendingRuleChangeRepository,
  ReleaseDeletedAccountRulesUseCase,
  RulesOwnerStore,
  ServerClock,
  UserSession,
} from '@block-apps/api'
import {
  expandEnabledGroupsToRules,
  type BlockRule,
  type PendingRuleChange,
} from '@block-apps/core'
import type { BlockerPort } from '../ports/blocker/BlockerPort'

export type AppRulesSyncDependencies = {
  readonly ruleRepository: Pick<BlockRuleRepository, 'list'>
  readonly groupRepository?: Pick<BlockGroupRepository, 'listGroups'>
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
    const { blocker, serverClock, userSession, rulesOwnerStore, groupRepository } = this.dependencies
    const groups = groupRepository ? await groupRepository.listGroups().catch(() => []) : []
    const effectiveRules = [...rules, ...expandEnabledGroupsToRules(groups)]
    const accountEmail = await userSession.currentUserEmail().catch(() => null)
    await blocker.applyRules({
      rules: effectiveRules,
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
