import type { NewBlockRule } from '@block-apps/api'
import {
  BROWSER_PROTECTION_TARGETS,
  type BlockRule,
  type PendingRuleChange,
  buildProtectionRule,
  readProtectionState,
} from '@block-apps/core'
import { View } from 'react-native'
import { useCardStyles } from '../../../theme/useCardStyles'
import { BrowserProtectionRow } from './BrowserProtectionRow'

type BrowserProtectionsCardProps = {
  rules: readonly BlockRule[]
  pendingChanges: readonly PendingRuleChange[]
  onCreate: (rule: NewBlockRule) => void
  onRemove: (ruleId: string) => void
  onCancel: (ruleId: string) => void
}

export function BrowserProtectionsCard(props: BrowserProtectionsCardProps) {
  const { rules, pendingChanges, onCreate, onRemove, onCancel } = props
  const cardStyles = useCardStyles()

  return (
    <View style={cardStyles.card}>
      {BROWSER_PROTECTION_TARGETS.map((target, index) => (
        <View key={target} style={index > 0 ? cardStyles.divider : undefined}>
          <BrowserProtectionRow
            target={target}
            state={readProtectionState(target, rules, pendingChanges)}
            onTurnOn={() => onCreate(buildProtectionRule(target))}
            onRequestTurnOff={onRemove}
            onCancelTurnOff={onCancel}
          />
        </View>
      ))}
    </View>
  )
}
