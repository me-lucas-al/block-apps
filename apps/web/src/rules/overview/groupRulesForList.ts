import { type BlockRule, isBrowserProtectionTarget } from '@block-apps/core'
import { RULE_KINDS, RULE_KIND_TEXTS } from '../drafts/ruleKinds'
import { describeRuleTarget } from '../texts/describeRuleTarget'

export type RuleGroup = {
  readonly title: string
  readonly appliesTo: string
  readonly readOnly: boolean
  readonly rules: readonly BlockRule[]
}

function isIphoneOnlyRule(rule: BlockRule): boolean {
  if (rule.targetType === 'iosSelection') return true
  return rule.targetType === 'protection' && !isBrowserProtectionTarget(rule.target)
}

function compareByTargetText(first: BlockRule, second: BlockRule): number {
  return describeRuleTarget(first).localeCompare(describeRuleTarget(second), 'pt-BR')
}

export function groupRulesForList(rules: readonly BlockRule[]): readonly RuleGroup[] {
  const editableGroups: RuleGroup[] = RULE_KINDS.map((kind) => ({
    title: RULE_KIND_TEXTS[kind].groupTitle,
    appliesTo: RULE_KIND_TEXTS[kind].appliesTo,
    readOnly: false,
    rules: rules.filter((rule) => rule.targetType === kind).sort(compareByTargetText),
  }))
  const iphoneGroup: RuleGroup = {
    title: 'Só no iPhone',
    appliesTo: 'Mude estas regras no próprio iPhone. Aqui elas aparecem só para consulta.',
    readOnly: true,
    rules: rules.filter(isIphoneOnlyRule).sort(compareByTargetText),
  }
  return [...editableGroups, iphoneGroup].filter((group) => group.rules.length > 0)
}
