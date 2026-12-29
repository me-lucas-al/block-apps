import type { BlockRule } from '@block-apps/core'
import { describeRuleTarget } from '../texts/describeRuleTarget'

function simplifyText(text: string): string {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()
}

export function filterRulesByText(
  rules: readonly BlockRule[],
  searchText: string,
): readonly BlockRule[] {
  const simplifiedSearch = simplifyText(searchText)
  if (!simplifiedSearch) return rules
  return rules.filter((rule) =>
    [describeRuleTarget(rule), rule.target].some((text) =>
      simplifyText(text).includes(simplifiedSearch),
    ),
  )
}
