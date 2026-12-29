import type { PendingRuleChange } from '@block-apps/core'

export function hasDueChange(pendingChanges: readonly PendingRuleChange[], now: Date): boolean {
  return pendingChanges.some(({ effectiveAt }) => new Date(effectiveAt).getTime() <= now.getTime())
}
