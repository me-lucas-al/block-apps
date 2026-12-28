import type { BlockRule } from '../../rules/blockRule'
import type { BrowserProtectionTarget } from '../browserProtections'

export function findProtectionRule(
  target: BrowserProtectionTarget,
  rules: readonly BlockRule[],
): BlockRule | undefined {
  return rules.find((rule) => rule.targetType === 'protection' && rule.target === target)
}
