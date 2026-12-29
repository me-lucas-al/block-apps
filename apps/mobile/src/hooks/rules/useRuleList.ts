import type { BlockRule, PendingRuleChange } from '@block-apps/core'
import { useCallback, useEffect, useState } from 'react'
import { describeAppFailure } from '../../errors/describeAppFailure'
import { keepListedTypes } from '../../rules/keepListedTypes'
import { useServices } from '../../services/ServicesContext'

export type RuleListState = ReturnType<typeof useRuleList>

export function useRuleList() {
  const { ruleRepository, pendingRuleChanges, rulesSync, listedTargetTypes, userSession } = useServices()
  const [rules, setRules] = useState<BlockRule[]>([])
  const [pendingChanges, setPendingChanges] = useState<PendingRuleChange[]>([])
  const [hasLoadedRules, setHasLoadedRules] = useState(false)
  const [reloadFailed, setReloadFailed] = useState(false)
  const [retrying, setRetrying] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [appliedVersion, setAppliedVersion] = useState(0)

  const showReloadFailure = useCallback((failure: unknown) => {
    setReloadFailed(true)
    setError(describeAppFailure(failure))
  }, [])

  const reloadRules = useCallback(async () => {
    await pendingRuleChanges.applyDueChanges().catch(() => undefined)
    const allRules = await ruleRepository.list()
    const currentPendingChanges = await pendingRuleChanges.listPendingChanges()
    setRules(keepListedTypes(allRules, listedTargetTypes))
    setPendingChanges(currentPendingChanges)
    setHasLoadedRules(true)
    setReloadFailed(false)
    setError(null)
    try {
      const accountId = await userSession.currentUserId()
      if (accountId) await rulesSync.push(allRules, currentPendingChanges, accountId)
    } catch (failure: unknown) {
      showReloadFailure(failure)
    }
    setAppliedVersion((version) => version + 1)
  }, [ruleRepository, pendingRuleChanges, rulesSync, listedTargetTypes, userSession, showReloadFailure])

  const reloadRulesOrShowFailure = useCallback(
    () => reloadRules().catch(showReloadFailure),
    [reloadRules, showReloadFailure],
  )

  const retryLoadingRules = async () => {
    setRetrying(true)
    await reloadRulesOrShowFailure()
    setRetrying(false)
  }

  useEffect(() => {
    void reloadRulesOrShowFailure()
    return ruleRepository.subscribeToRuleChanges(() => void reloadRulesOrShowFailure())
  }, [reloadRulesOrShowFailure, ruleRepository])

  return {
    rules,
    pendingChanges,
    hasLoadedRules,
    reloadFailed,
    retrying,
    error,
    appliedVersion,
    setError,
    reloadRules,
    retryLoadingRules,
  }
}
