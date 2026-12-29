import {
  type BlockRule,
  BROWSER_PROTECTION_TEXTS,
  buildAppLabeler,
  IOS_DENY_APP_REMOVAL_TARGET,
  isBrowserProtectionTarget,
  POPULAR_ANDROID_APPS,
} from '@block-apps/core'

export type RuleTarget = Pick<BlockRule, 'targetType' | 'target'>

export const labelAndroidApp = buildAppLabeler([], POPULAR_ANDROID_APPS)

export function describeRuleTarget({ targetType, target }: RuleTarget): string {
  if (targetType === 'app') return labelAndroidApp(target)
  if (targetType !== 'protection') return target
  if (isBrowserProtectionTarget(target)) return BROWSER_PROTECTION_TEXTS[target].title
  return target === IOS_DENY_APP_REMOVAL_TARGET ? 'Impedir a remoção de apps' : target
}
