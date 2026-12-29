import {
  type BlockRule,
  type BrowserProtectionTarget,
  type PendingRuleChange,
  readProtectionState,
} from '@block-apps/core'
import type { RulesOverview } from './LoadRulesOverviewUseCase'

export type ProtectionOverview = {
  readonly rule: BlockRule | undefined
  readonly removal: PendingRuleChange | undefined
}

export function readProtectionOverview(
  target: BrowserProtectionTarget,
  { rules, pendingChanges }: Pick<RulesOverview, 'rules' | 'pendingChanges'>,
): ProtectionOverview {
  const protectionState = readProtectionState(target, rules, pendingChanges)
  if (protectionState.status === 'off') return { rule: undefined, removal: undefined }
  return {
    rule: rules.find(({ id }) => id === protectionState.ruleId),
    removal: protectionState.status === 'turningOff' ? protectionState.removal : undefined,
  }
}
