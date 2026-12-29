import type { BlockRule, PendingRuleChange } from '@block-apps/core'
import { RULE_KIND_LABELS, type RuleKind } from '../ruleKinds'
import { RuleItem } from './RuleItem'

type RuleListProps = {
  readonly kind: RuleKind
  readonly rules: readonly BlockRule[]
  readonly pendingChanges: readonly PendingRuleChange[]
  readonly onRemove: (ruleId: string) => void
  readonly onCancel: (changeId: string) => void
}

export function RuleList({ kind, rules, pendingChanges, onRemove, onCancel }: RuleListProps) {
  const rulesOfKind = rules.filter((rule) => rule.targetType === kind)

  if (rulesOfKind.length === 0) {
    return (
      <div className="empty">
        <strong>{RULE_KIND_LABELS[kind].empty}</strong>
        <span>Vale em todos os navegadores com a extensão e a sua conta.</span>
      </div>
    )
  }

  return (
    <ul className="rule-list">
      {rulesOfKind.map((rule) => (
        <RuleItem
          key={rule.id}
          rule={rule}
          pendingChange={pendingChanges.find((change) => change.ruleId === rule.id)}
          onRemove={onRemove}
          onCancel={onCancel}
        />
      ))}
    </ul>
  )
}
