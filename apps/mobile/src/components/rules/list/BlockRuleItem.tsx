import type { BlockRule, PendingRuleChange } from '@block-apps/core'
import { Text, View } from 'react-native'
import { useCardStyles } from '../../../theme/useCardStyles'
import { useTextStyles } from '../../../theme/useTextStyles'
import { RuleSchedule } from '../schedule/RuleSchedule'
import { PendingChangeBadge } from './PendingChangeBadge'
import { RuleRemovalButton } from './RuleRemovalButton'

type BlockRuleItemProps = {
  rule: BlockRule
  label: string
  pendingChange: PendingRuleChange | undefined
  onRemove: (ruleId: string) => void
  onCancel: (ruleId: string) => void
}

export function BlockRuleItem({ rule, label, pendingChange, onRemove, onCancel }: BlockRuleItemProps) {
  const cardStyles = useCardStyles()
  const textStyles = useTextStyles()

  return (
    <View style={[cardStyles.card, cardStyles.row]}>
      <View style={cardStyles.rowTexts}>
        <Text style={textStyles.itemTitle}>{label}</Text>
        <RuleSchedule rule={rule} />
        <PendingChangeBadge pendingChange={pendingChange} />
      </View>
      <RuleRemovalButton
        ruleId={rule.id}
        ruleLabel={label}
        pendingChange={pendingChange}
        onRemove={onRemove}
        onCancel={onCancel}
      />
    </View>
  )
}
