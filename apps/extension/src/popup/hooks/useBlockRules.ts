import { describeApiFailure, type NewBlockRule } from '@block-apps/api'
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
  const { ruleRepository, pendingRuleChanges, background } = useServices()
  const [rules, setRules] = useState<BlockRule[]>([])
  const [pendingChanges, setPendingChanges] = useState<PendingRuleChange[]>([])
  const [loadStatus, setLoadStatus] = useState<RulesLoadStatus>('loading')
  const [error, setError] = useState<string | null>(null)

  const reloadRules = useCallback(async () => {
    try {
      await pendingRuleChanges.applyDueChanges()
      setRules((await ruleRepository.list()).filter(isBrowserRule))
      setPendingChanges(await pendingRuleChanges.listPendingChanges())
      setLoadStatus('ready')
    } catch (failure) {
      setError(describeApiFailure(failure))
      setLoadStatus((status) => (status === 'loading' ? 'failed' : status))
    }
  }, [ruleRepository, pendingRuleChanges])

  const changeRulesThenReload = useCallback(
    async (change: () => Promise<unknown>): Promise<boolean> => {
      setError(null)
      try {
        await change()
      } catch (failure) {
        setError(describeApiFailure(failure))
        return false
      }
      background.notifyRulesChanged()
      await reloadRules()
      return true
    },
    [background, reloadRules],
  )

  const retryLoadingRules = async () => {
    setError(null)
    setLoadStatus('loading')
    await reloadRules()
  }

  useEffect(() => {
    void reloadRules()
  }, [reloadRules])

  return {
    rules,
    pendingChanges,
    loadStatus,
    error,
    retryLoadingRules,
    create: (rule: NewBlockRule) => changeRulesThenReload(() => ruleRepository.create(rule)),
    requestRemoval: (ruleId: string) =>
      changeRulesThenReload(() => pendingRuleChanges.requestRemoval(ruleId)),
    cancelChange: (changeId: string) =>
      changeRulesThenReload(() => pendingRuleChanges.cancelPendingChange(changeId)),
  }
}
