import { type PendingRuleChange, describePendingChange } from '@block-apps/core'
import { StatusBadge } from '../../ui/status/StatusBadge'

type PendingChangeBadgeProps = {
  pendingChange: PendingRuleChange | undefined
}

export function PendingChangeBadge({ pendingChange }: PendingChangeBadgeProps) {
  if (!pendingChange) return null
  return <StatusBadge tone="pending" label={describePendingChange(pendingChange, new Date())} />
}
