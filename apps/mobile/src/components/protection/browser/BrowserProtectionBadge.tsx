import type { ProtectionState } from '@block-apps/core'
import { PendingChangeBadge } from '../../rules/list/PendingChangeBadge'
import { StatusBadge } from '../../ui/status/StatusBadge'

type BrowserProtectionBadgeProps = {
  state: ProtectionState
}

export function BrowserProtectionBadge({ state }: BrowserProtectionBadgeProps) {
  if (state.status === 'turningOff') return <PendingChangeBadge pendingChange={state.removal} />
  if (state.status === 'on') return <StatusBadge tone="active" label="Ligada" />
  return <StatusBadge tone="inactive" label="Desligada" />
}
