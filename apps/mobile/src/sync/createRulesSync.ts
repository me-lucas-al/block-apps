import { ReleaseDeletedAccountRulesUseCase } from '@block-apps/api'
import type { createMobileServices } from '../adapters/createMobileServices'
import type { BlockerPort } from '../ports/blocker/BlockerPort'
import { AppRulesSync } from './AppRulesSync'

type RulesSyncServices = Pick<
  ReturnType<typeof createMobileServices>,
  | 'ruleRepository'
  | 'groupRepository'
  | 'pendingRuleChanges'
  | 'session'
  | 'http'
  | 'authenticator'
  | 'accountGateway'
  | 'rulesOwnerStore'
>

export function createRulesSync(
  mobile: RulesSyncServices,
  blocker: BlockerPort,
): AppRulesSync {
  return new AppRulesSync({
    ruleRepository: mobile.ruleRepository,
    groupRepository: mobile.groupRepository,
    pendingRuleChanges: mobile.pendingRuleChanges,
    userSession: mobile.session,
    serverClock: mobile.http.serverClock,
    blocker,
    rulesOwnerStore: mobile.rulesOwnerStore,
    deletedAccountRules: new ReleaseDeletedAccountRulesUseCase({
      rulesOwnerStore: mobile.rulesOwnerStore,
      accountGateway: mobile.accountGateway,
      userSession: mobile.session,
      authenticator: mobile.authenticator,
      clearLocalRules: (ownerId) =>
        blocker.applyRules({
          rules: [],
          pendingChanges: [],
          accountId: ownerId,
          legacyAccountId: null,
          serverNowIso: mobile.http.serverClock.lastServerTimeIso(),
        }),
    }),
  })
}
