import {
  type BlockRuleRepository,
  type HttpApiClient,
  HttpBlockRuleRepository,
  HttpPendingRuleChangeRepository,
  type PendingRuleChangeRepository,
} from '@block-apps/api'
import { LoadRulesOverviewUseCase } from '../rules/overview/LoadRulesOverviewUseCase'

export type RuleServices = {
  readonly ruleRepository: BlockRuleRepository
  readonly pendingRuleChanges: PendingRuleChangeRepository
  readonly loadRulesOverview: LoadRulesOverviewUseCase
}

export function createRuleServices(apiClient: HttpApiClient): RuleServices {
  const ruleRepository = new HttpBlockRuleRepository(apiClient)
  const pendingRuleChanges = new HttpPendingRuleChangeRepository(apiClient)
  return {
    ruleRepository,
    pendingRuleChanges,
    loadRulesOverview: new LoadRulesOverviewUseCase(ruleRepository, pendingRuleChanges),
  }
}
