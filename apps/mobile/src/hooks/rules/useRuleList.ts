import type { BlockRule, PendingRuleChange } from '@block-apps/core'
import { useCallback, useEffect, useState } from 'react'
import { describeAppFailure } from '../../errors/describeAppFailure'
import { keepListedTypes } from '../../rules/keepListedTypes'
import { useServices } from '../../services/ServicesContext'

export function useRuleList() {
  const { ruleRepository, pendingRuleChanges, rulesSync, listedTargetTypes, userSession } = useServices()
  const [rules, setRules] = useState<BlockRule[]>([])
  const [pendingChanges, setPendingChanges] = useState<PendingRuleChange[]>([])
  const [hasLoadedRules, setHasLoadedRules] = useState(false)
  const [retrying, setRetrying] = useState(false)
  const [reloadError, setReloadError] = useState<string | null>(null)
  const [appliedVersion, setAppliedVersion] = useState(0)

  const applyRulesOnDevice = useCallback(
    async (allRules: BlockRule[], currentPendingChanges: PendingRuleChange[]) => {
      try {
        const accountId = await userSession.currentUserId()
        if (accountId) await rulesSync.push(allRules, currentPendingChanges, accountId)
      } catch (failure: unknown) {
        setReloadError(describeAppFailure(failure))
      }
      setAppliedVersion((version) => version + 1)
    },
    [rulesSync, userSession],
  )

  const reloadRules = useCallback(async () => {
    await pendingRuleChanges.applyDueChanges().catch(() => undefined)
    try {
      const allRules = await ruleRepository.list()
      const currentPendingChanges = await pendingRuleChanges.listPendingChanges()
      setRules(keepListedTypes(allRules, listedTargetTypes))
      setPendingChanges(currentPendingChanges)
      setHasLoadedRules(true)
      setReloadError(null)
      await applyRulesOnDevice(allRules, currentPendingChanges)
    } catch (failure: unknown) {
      setReloadError(describeAppFailure(failure))
      throw failure
    }
  }, [ruleRepository, pendingRuleChanges, listedTargetTypes, applyRulesOnDevice])

  const reloadRulesInBackground = useCallback(
    () => reloadRules().catch(() => undefined),
    [reloadRules],
  )

  const retryLoadingRules = async () => {
    setRetrying(true)
    await reloadRulesInBackground()
    setRetrying(false)
  }

  useEffect(() => {
    void reloadRulesInBackground()
    return ruleRepository.subscribeToRuleChanges(() => void reloadRulesInBackground())
  }, [reloadRulesInBackground, ruleRepository])

  return {
    rules,
    pendingChanges,
    hasLoadedRules,
    reloadError,
    retrying,
    appliedVersion,
    reloadRules,
    retryLoadingRules,
  }
}
