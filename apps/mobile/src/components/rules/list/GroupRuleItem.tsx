import type { BlockRule, PendingRuleChange } from '@block-apps/core'
import { spacing } from '@block-apps/design'
import { StyleSheet, Text, View } from 'react-native'
import { describeSelectionLimitWarning } from '../../../rules/describeSelectionLimitWarning'
import { useCardStyles } from '../../../theme/useCardStyles'
import { useTextStyles } from '../../../theme/useTextStyles'
import { Button } from '../../ui/button/Button'
import { Notice } from '../../ui/Notice'
import { RuleSchedule } from '../schedule/RuleSchedule'
import { PendingChangeBadge } from './PendingChangeBadge'
import { RuleRemovalButton } from './RuleRemovalButton'

type GroupRuleItemProps = {
  rule: BlockRule
  appsChosen: boolean
  selectionUnreadable: boolean
  overAppLimit: boolean
  alwaysBlockedForLackOfSlots: boolean
  pendingChange: PendingRuleChange | undefined
  onChooseApps: (rule: BlockRule) => void
  onRemove: (ruleId: string) => void
  onCancel: (ruleId: string) => void
}

export function GroupRuleItem(props: GroupRuleItemProps) {
  const { rule, appsChosen, selectionUnreadable, overAppLimit } = props
  const { alwaysBlockedForLackOfSlots, pendingChange } = props
  const cardStyles = useCardStyles()
  const textStyles = useTextStyles()
  const chooseAppsLabel = appsChosen ? 'Editar apps' : 'Escolher apps'

  return (
    <View style={[cardStyles.card, cardStyles.row]}>
      <View style={cardStyles.rowTexts}>
        <Text style={textStyles.itemTitle}>{rule.target}</Text>
        <RuleSchedule rule={rule} />
        {selectionUnreadable && (
          <Notice tone="danger" message="A escolha de apps guardada não pôde ser lida. Escolha de novo." />
        )}
        {!appsChosen && !selectionUnreadable && (
          <Notice tone="danger" message="Escolha os apps de novo neste aparelho." />
        )}
        {overAppLimit && <Notice tone="danger" message={describeSelectionLimitWarning('singleGroup')} />}
        {alwaysBlockedForLackOfSlots && (
          <Notice tone="danger" message="Há horários demais: este grupo fica bloqueado o tempo todo." />
        )}
        <PendingChangeBadge pendingChange={pendingChange} />
      </View>
      <View style={styles.actions}>
        <Button
          label={chooseAppsLabel}
          accessibilityLabel={`${chooseAppsLabel} de ${rule.target}`}
          variant="secondary"
          disabled={pendingChange?.kind === 'delete'}
          onPress={() => props.onChooseApps(rule)}
        />
        <RuleRemovalButton
          ruleId={rule.id}
          ruleLabel={rule.target}
          pendingChange={pendingChange}
          onRemove={props.onRemove}
          onCancel={props.onCancel}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  actions: { gap: spacing.sm },
})
