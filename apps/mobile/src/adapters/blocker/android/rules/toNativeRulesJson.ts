import { type BlockRule, isBrowserProtectionTarget } from '@block-apps/core'

function isEnforcedOnAndroid(rule: BlockRule): boolean {
  if (rule.targetType === 'protection') return isBrowserProtectionTarget(rule.target)
  return rule.targetType === 'app' || rule.targetType === 'site' || rule.targetType === 'keyword'
}

export function toNativeRulesJson(rules: readonly BlockRule[]): string {
  const enforcedRules = rules
    .filter(isEnforcedOnAndroid)
    .map(({ id, targetType, target, mode, windows }) => ({ id, targetType, target, mode, windows }))
  return JSON.stringify(enforcedRules)
}
