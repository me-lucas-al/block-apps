import type { NewBlockRule } from '@block-apps/api'
import type { BlockRule } from '@block-apps/core'
import { describeAppFailure } from '../../errors/describeAppFailure'
import { useServices } from '../../services/ServicesContext'
import { useRuleList } from './useRuleList'

export function useBlockRules() {
  const { ruleRepository, pendingRuleChanges, groupSelection, selectionRemovalHolder } = useServices()
  const ruleList = useRuleList()
  const { reloadRules, setError } = ruleList

  const changeRulesThenReload = async (change: () => Promise<unknown>) => {
    try {
      setError(null)
      await change()
      await reloadRules()
    } catch (failure: unknown) {
      setError(describeAppFailure(failure))
      throw failure
    }
  }

  const cancelPendingChangeAndSelectionRemoval = async (ruleId: string) => {
    await pendingRuleChanges.cancelPendingChange(ruleId)
    groupSelection?.discardPendingRemoval(ruleId)
  }

  const keepOrCancelHold = async (ruleId: string, effectiveAt: string) => {
    try {
      await groupSelection?.holdPendingRemoval(ruleId, effectiveAt)
    } catch (failure: unknown) {
      await pendingRuleChanges.cancelPendingChange(ruleId).catch(() => undefined)
      throw failure
    }
  }

  const holdSelectionRemoval = async (rule: BlockRule): Promise<boolean> => {
    try {
      const change = await selectionRemovalHolder.holdRemovalOf(rule)
      await keepOrCancelHold(rule.id, change.effectiveAt)
      await reloadRules()
      return true
    } catch (failure: unknown) {
      setError(describeAppFailure(failure))
      return false
    }
  }

  return {
    ...ruleList,
    create: (rule: NewBlockRule) => changeRulesThenReload(() => ruleRepository.create(rule)),
    requestRemoval: (ruleId: string) =>
      changeRulesThenReload(() => pendingRuleChanges.requestRemoval(ruleId)).catch(() => undefined),
    cancelChange: (ruleId: string) =>
      changeRulesThenReload(() => cancelPendingChangeAndSelectionRemoval(ruleId)).catch(
        () => undefined,
      ),
    holdSelectionRemovalUntilCooldownEnds: holdSelectionRemoval,
  }
}
