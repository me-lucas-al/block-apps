import type { BlockRule } from '@block-apps/core'
import { describeRuleState, type RuleState } from '../../../components/rules/state/describeRuleState'
import { groupRulesForList } from '../../../rules/overview/groupRulesForList'
import { describeRuleTarget } from '../../../rules/texts/describeRuleTarget'

export type ListedRule = {
  readonly rule: BlockRule
  readonly name: string
  readonly state: RuleState
}

export type AccountSummary = {
  readonly headline: string
  readonly listedRules: readonly ListedRule[]
}

function describeHeadline(rules: readonly BlockRule[], listedRules: readonly ListedRule[]): string {
  if (rules.length === 0) return 'Nada bloqueado ainda.'
  if (listedRules.length === 0) return 'Seus bloqueios estão ligados.'
  const openRules = listedRules.filter(({ state }) => state.open)
  if (openRules.length === 0) return 'Tudo bloqueado agora.'
  const [firstOpen] = openRules
  if (openRules.length === 1 && firstOpen) return `Agora, ${firstOpen.name} está ${firstOpen.state.summary}.`
  return `${openRules.length} bloqueios livres agora.`
}

export function buildAccountSummary(rules: readonly BlockRule[], now: Date): AccountSummary {
  const listedRules = groupRulesForList(rules)
    .filter(({ readOnly }) => !readOnly)
    .flatMap((group) => group.rules)
    .map((rule) => ({ rule, name: describeRuleTarget(rule), state: describeRuleState(rule, now) }))
    .sort((first, second) => Number(second.state.open) - Number(first.state.open))

  return { headline: describeHeadline(rules, listedRules), listedRules }
}
