import type { PendingRuleChange } from '@block-apps/core'
import type { RuleChanges } from '../../../hooks/rules/useRuleChanges'
import type { RuleGroup } from '../../../rules/overview/groupRulesForList'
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
    <section key={title} className="rule-group">
      <h2>
        {title} <span className="rule-count">{rules.length}</span>
      </h2>
      <p className="field-hint">{appliesTo}</p>
      <ul className="rule-list">
        {rules.map((rule) =>
          readOnly ? (
            <li key={rule.id} className="rule-row">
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
      </ul>
    </section>
  ))
}
