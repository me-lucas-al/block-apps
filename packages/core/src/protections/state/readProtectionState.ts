import type { BlockRule } from '../../rules/blockRule'
import type { PendingRuleChange } from '../../rules/pendingRuleChange'
import type { BrowserProtectionTarget } from '../browserProtections'
import { findProtectionRule } from './findProtectionRule'

export type ProtectionState =
  | { readonly status: 'off' }
  | { readonly status: 'on'; readonly ruleId: string }
  | { readonly status: 'turningOff'; readonly ruleId: string; readonly removal: PendingRuleChange }

export function readProtectionState(
  target: BrowserProtectionTarget,
  rules: readonly BlockRule[],
  pendingChanges: readonly PendingRuleChange[],
): ProtectionState {
  const rule = findProtectionRule(target, rules)
  if (!rule) return { status: 'off' }

  const removal = pendingChanges.find(
    (change) => change.ruleId === rule.id && change.kind === 'delete',
  )
  if (removal) return { status: 'turningOff', ruleId: rule.id, removal }
  return { status: 'on', ruleId: rule.id }
}
