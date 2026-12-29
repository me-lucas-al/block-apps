import type { NewBlockRule } from '@block-apps/api'
import {
  BROWSER_PROTECTION_TARGETS,
  type BlockRule,
  type PendingRuleChange,
  buildProtectionRule,
  readProtectionState,
} from '@block-apps/core'
import { ProtectionItem } from './ProtectionItem'

type ProtectionListProps = {
  rules: readonly BlockRule[]
  pendingChanges: readonly PendingRuleChange[]
  onCreate: (rule: NewBlockRule) => Promise<boolean>
  onRemove: (ruleId: string) => void
  onCancel: (changeId: string) => void
}

export function ProtectionList(props: ProtectionListProps) {
  const { rules, pendingChanges, onCreate, onRemove, onCancel } = props

  return (
    <ul className="rule-list">
      {BROWSER_PROTECTION_TARGETS.map((target) => (
        <ProtectionItem
          key={target}
          target={target}
          state={readProtectionState(target, rules, pendingChanges)}
          onTurnOn={(chosenTarget) => void onCreate(buildProtectionRule(chosenTarget))}
          onRequestTurnOff={onRemove}
          onCancelTurnOff={onCancel}
        />
      ))}
    </ul>
  )
}
