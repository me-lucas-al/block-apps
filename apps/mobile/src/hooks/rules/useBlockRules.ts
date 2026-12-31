import { isRuleProtectionCancelled, type NewBlockRule } from '@block-apps/api'
import type { BlockRule } from '@block-apps/core'
import { useState } from 'react'
import { describeAppFailure } from '../../errors/describeAppFailure'
import { useServices } from '../../services/ServicesContext'
import { useRuleList } from './useRuleList'

export type BlockRulesState = ReturnType<typeof useBlockRules>

export function useBlockRules() {
  const {
    ruleRepository,
    pendingRuleChanges,
    ruleProtection,
    groupSelection,
    selectionRemovalHolder,
  } = useServices()
  const { reloadRules, reloadError, ...ruleList } = useRuleList()
  const [changeError, setChangeError] = useState<string | null>(null)

  const changeRulesThenReload = async (change: () => Promise<unknown>) => {
    setChangeError(null)
    try {
      await ruleProtection.runProtected(change)
    } catch (failure: unknown) {
      if (!isRuleProtectionCancelled(failure)) setChangeError(describeAppFailure(failure))
      throw failure
    }
    await reloadRules()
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
      const change = await ruleProtection.runProtected(() =>
        selectionRemovalHolder.holdRemovalOf(rule),
      )
      await keepOrCancelHold(rule.id, change.effectiveAt)
      await reloadRules()
      return true
    } catch (failure: unknown) {
      if (!isRuleProtectionCancelled(failure)) setChangeError(describeAppFailure(failure))
      return false
    }
  }

  return {
    ...ruleList,
    error: changeError ?? reloadError,
    reloadFailed: reloadError !== null,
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
