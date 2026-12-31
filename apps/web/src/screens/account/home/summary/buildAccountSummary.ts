import type { BlockRule } from '@block-apps/core'
import { describeRuleState, type RuleState } from '../../../../components/rules/state/describeRuleState'
import { groupRulesForList } from '../../../../rules/overview/groupRulesForList'
import { describeRuleTarget } from '../../../../rules/texts/describeRuleTarget'

export type ListedRule = {
  readonly rule: BlockRule
  readonly name: string
  readonly state: RuleState
  readonly iphoneOnly: boolean
}

export type AccountSummary = {
  readonly headline: string
  readonly listedRules: readonly ListedRule[]
}

type HeadlineInput = {
  readonly ruleCount: number
  readonly listedRules: readonly ListedRule[]
  readonly missingDevice: boolean
}

function describeHeadline({ ruleCount, listedRules, missingDevice }: HeadlineInput): string {
  if (ruleCount === 0) return 'Nada bloqueado ainda.'
  if (missingDevice) return 'Falta instalar o Block Apps em um aparelho.'
  if (listedRules.length === 0) return 'Seus bloqueios estão ligados.'
  const openRules = listedRules.filter(({ state }) => state.open)
  if (openRules.length === 0) return 'Tudo bloqueado agora.'
  const [firstOpen] = openRules
  if (openRules.length === 1 && firstOpen) return `Agora, ${firstOpen.name} está ${firstOpen.state.summary}.`
  return `${openRules.length} bloqueios livres agora.`
}

export function buildAccountSummary(
  rules: readonly BlockRule[],
  now: Date,
  missingDevice = false,
): AccountSummary {
  const listedRules = groupRulesForList(rules)
    .flatMap(({ readOnly, rules: groupedRules }) =>
      groupedRules.map((rule) => ({
        rule,
        name: describeRuleTarget(rule),
        state: describeRuleState(rule, now),
        iphoneOnly: readOnly,
      })),
    )
    .filter(({ rule }) => rule.targetType !== 'protection')
    .sort((first, second) => Number(second.state.open) - Number(first.state.open))

  return { headline: describeHeadline({ ruleCount: rules.length, listedRules, missingDevice }), listedRules }
}
