import { RuleCountInitializingDueChangeApplier } from '../cooldown/applying/RuleCountInitializingDueChangeApplier'
import { ApplyDueChangesForUserUseCase } from '../cooldown/use-cases/ApplyDueChangesForUserUseCase'
import type { Clock } from '../domain/time/Clock'
import { InitializeRuleCountUseCase } from '../rules/quota/InitializeRuleCountUseCase'
import type { ApiStores } from './ApiStores'

export function createApplyDueChangesForUserUseCase(
  stores: ApiStores,
  clock: Clock,
): ApplyDueChangesForUserUseCase {
  const initializeRuleCount = new InitializeRuleCountUseCase(
    stores.blockRuleStore,
    stores.ruleCountStore,
  )
  return new ApplyDueChangesForUserUseCase(
    stores.pendingChangeStore,
    new RuleCountInitializingDueChangeApplier(stores.dueChangeApplier, initializeRuleCount),
    clock,
  )
}
