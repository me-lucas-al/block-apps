import type { PendingRuleChange } from '@block-apps/core'
import { useEffect } from 'react'
import { hasDueChange } from '../../rules/overview/hasDueChange'

export function useOutdatedRulesReload(
  pendingChanges: readonly PendingRuleChange[],
  now: Date,
  reloadRules: () => Promise<void>,
): void {
  const changeIsDue = hasDueChange(pendingChanges, now)

  useEffect(() => {
    if (changeIsDue) void reloadRules()
  }, [changeIsDue, reloadRules])

  useEffect(() => {
    const reloadWhenPageIsVisible = () => {
      if (document.visibilityState === 'visible') void reloadRules()
    }
    document.addEventListener('visibilitychange', reloadWhenPageIsVisible)
    return () => document.removeEventListener('visibilitychange', reloadWhenPageIsVisible)
  }, [reloadRules])
}
