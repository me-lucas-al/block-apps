import { describeApiFailure, isRuleProtectionCancelled, type NewBlockRule } from '@block-apps/api'
import { type BlockRule, type PendingRuleChange, isBrowserProtectionTarget } from '@block-apps/core'
import { useCallback, useEffect, useState } from 'react'
import { RULE_KINDS } from '../components/rules/ruleKinds'
import { useServices } from '../services/ServicesContext'

export type RulesLoadStatus = 'loading' | 'ready' | 'failed'

function isBrowserRule(rule: BlockRule): boolean {
  if (rule.targetType === 'protection') return isBrowserProtectionTarget(rule.target)
  return RULE_KINDS.some((kind) => kind === rule.targetType)
}

export function useBlockRules() {
  const { ruleRepository, pendingRuleChanges, ruleProtection, background } = useServices()
  const [rules, setRules] = useState<BlockRule[]>([])
  const [pendingChanges, setPendingChanges] = useState<PendingRuleChange[]>([])
  const [loadStatus, setLoadStatus] = useState<RulesLoadStatus>('loading')
  const [hasLoadedRules, setHasLoadedRules] = useState(false)
  const [retrying, setRetrying] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const reloadRules = useCallback(async () => {
    try {
      await pendingRuleChanges.applyDueChanges()
      const loadedRules = await ruleRepository.list()
      const loadedChanges = await pendingRuleChanges.listPendingChanges()
      setRules(loadedRules.filter(isBrowserRule))
      setPendingChanges(loadedChanges)
      setHasLoadedRules(true)
      setLoadStatus('ready')
      setError(null)
    } catch (failure) {
      setError(describeApiFailure(failure))
      setLoadStatus('failed')
    }
  }, [ruleRepository, pendingRuleChanges])

  const changeRulesThenReload = useCallback(
    async (change: () => Promise<unknown>): Promise<boolean> => {
      setError(null)
      try {
        await ruleProtection.runProtected(change)
      } catch (failure) {
        if (!isRuleProtectionCancelled(failure)) setError(describeApiFailure(failure))
        return false
      }
      background.notifyRulesChanged()
      await reloadRules()
      return true
    },
    [background, reloadRules, ruleProtection],
  )

  const retryLoadingRules = async () => {
    if (retrying) return
    setRetrying(true)
    await reloadRules()
    setRetrying(false)
  }

  useEffect(() => {
    void reloadRules()
  }, [reloadRules])

  return {
    rules,
    pendingChanges,
    loadStatus,
    hasLoadedRules,
    retrying,
    error,
    retryLoadingRules,
    create: (rule: NewBlockRule) => changeRulesThenReload(() => ruleRepository.create(rule)),
    requestRemoval: (ruleId: string) =>
      changeRulesThenReload(() => pendingRuleChanges.requestRemoval(ruleId)),
    cancelChange: (changeId: string) =>
      changeRulesThenReload(() => pendingRuleChanges.cancelPendingChange(changeId)),
  }
}
