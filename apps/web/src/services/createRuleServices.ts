import {
  type BlockGroupRepository,
  type BlockRuleRepository,
  type HttpApiClient,
  HttpBlockGroupRepository,
  HttpBlockRuleRepository,
  HttpPendingRuleChangeRepository,
  type PendingRuleChangeRepository,
} from '@block-apps/api'
import { LoadRulesOverviewUseCase } from '../rules/overview/LoadRulesOverviewUseCase'

export type RuleServices = {
  readonly ruleRepository: BlockRuleRepository
  readonly groupRepository: BlockGroupRepository
  readonly pendingRuleChanges: PendingRuleChangeRepository
  readonly loadRulesOverview: LoadRulesOverviewUseCase
}

export function createRuleServices(apiClient: HttpApiClient): RuleServices {
  const ruleRepository = new HttpBlockRuleRepository(apiClient)
  const groupRepository = new HttpBlockGroupRepository(apiClient)
  const pendingRuleChanges = new HttpPendingRuleChangeRepository(apiClient)
  return {
    ruleRepository,
    groupRepository,
    pendingRuleChanges,
    loadRulesOverview: new LoadRulesOverviewUseCase(ruleRepository, pendingRuleChanges),
  }
}
