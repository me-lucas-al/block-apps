import type { PendingRuleChange } from '@block-apps/core'
import type { RuleChanges } from '../../../hooks/rules/useRuleChanges'
import type { RuleGroup } from '../../../rules/overview/groupRulesForList'
import { RuleGroupSection } from './RuleGroupSection'
import { RuleRow } from './RuleRow'
import { RuleSummary } from './RuleSummary'

type RuleGroupsProps = {
  readonly groups: readonly RuleGroup[]
  readonly pendingChanges: readonly PendingRuleChange[]
  readonly now: Date
  readonly ruleChanges: RuleChanges
}

export function RuleGroups({ groups, pendingChanges, now, ruleChanges }: RuleGroupsProps) {
  const findPendingChange = (ruleId: string) =>
    pendingChanges.find((change) => change.ruleId === ruleId)

  return groups.map(({ title, appliesTo, readOnly, rules }) => (
    <RuleGroupSection key={title} title={title} ruleCount={rules.length} appliesTo={appliesTo}>
      {rules.map((rule) =>
        readOnly ? (
          <li key={rule.id} className="rule">
            <RuleSummary rule={rule} pendingChange={findPendingChange(rule.id)} now={now} />
          </li>
        ) : (
          <RuleRow
            key={rule.id}
            rule={rule}
            pendingChange={findPendingChange(rule.id)}
            now={now}
            ruleChanges={ruleChanges}
          />
        ),
      )}
    </RuleGroupSection>
  ))
}
