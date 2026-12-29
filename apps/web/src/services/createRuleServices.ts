import {
  type Authenticator,
  type BlockRuleRepository,
  type HttpApiClient,
  HttpBlockRuleRepository,
  HttpPendingRuleChangeRepository,
  type PendingRuleChangeRepository,
  type UserSession,
} from '@block-apps/api'
import { LoadRulesOverviewUseCase } from '../rules/overview/LoadRulesOverviewUseCase'
import { EndLostSessionUseCase } from '../session/EndLostSessionUseCase'

export type RuleServices = {
  readonly ruleRepository: BlockRuleRepository
  readonly pendingRuleChanges: PendingRuleChangeRepository
  readonly loadRulesOverview: LoadRulesOverviewUseCase
  readonly endLostSession: EndLostSessionUseCase
}

export function createRuleServices(
  apiClient: HttpApiClient,
  authenticator: Authenticator,
  userSession: UserSession,
): RuleServices {
  const ruleRepository = new HttpBlockRuleRepository(apiClient)
  const pendingRuleChanges = new HttpPendingRuleChangeRepository(apiClient)
  return {
    ruleRepository,
    pendingRuleChanges,
    loadRulesOverview: new LoadRulesOverviewUseCase(ruleRepository, pendingRuleChanges),
    endLostSession: new EndLostSessionUseCase(authenticator, userSession),
  }
}
