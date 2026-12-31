import type { BlockRule, PendingRuleChange } from '@block-apps/core'
import { Image, Pressable, Text, View } from 'react-native'
import { createThemedStyles } from '../../../theme/createThemedStyles'
import { useTextStyles } from '../../../theme/useTextStyles'
import { useThemeColors } from '../../../theme/useThemeColors'
import { SystemIcon, type SystemIconName } from '../../ui/SystemIcon'
import { RuleSchedule } from '../schedule/RuleSchedule'
import { PendingChangeBadge } from './PendingChangeBadge'
import { RuleRemovalButton } from './RuleRemovalButton'

type BlockRuleItemProps = {
  rule: BlockRule
  label: string
  iconUri?: string
  pendingChange: PendingRuleChange | undefined
  showDivider?: boolean
  onOpenDetail?: (ruleId: string) => void
  onRemove?: (ruleId: string) => void
  onCancel?: (ruleId: string) => void
}

function fallbackIconFor(targetType: BlockRule['targetType']): SystemIconName {
  if (targetType === 'keyword') return 'magnify'
  if (targetType === 'site') return 'web'
  return 'apps'
}

export function BlockRuleItem(props: BlockRuleItemProps) {
  const { rule, label, iconUri, pendingChange, showDivider = false } = props
  const { onOpenDetail, onRemove, onCancel } = props
  const textStyles = useTextStyles()
  const colors = useThemeColors()
  const styles = useItemStyles()

  const content = (
    <View style={[styles.row, showDivider && styles.divider]}>
      {iconUri ? (
        <Image source={{ uri: iconUri }} style={styles.appIcon} />
      ) : (
        <SystemIcon
          name={fallbackIconFor(rule.targetType)}
          size={21}
          color={rule.targetType === 'keyword' ? colors.primary : colors.mutedInk}
        />
      )}
      <View style={styles.texts}>
        <Text numberOfLines={1} style={textStyles.itemTitle}>
          {label}
        </Text>
        <RuleSchedule rule={rule} compact={Boolean(onOpenDetail)} />
        <PendingChangeBadge pendingChange={pendingChange} />
      </View>
      {onOpenDetail ? (
        <SystemIcon name="chevron-right" size={18} color={colors.mutedInk} />
      ) : (
        onRemove &&
        onCancel && (
          <RuleRemovalButton
            ruleId={rule.id}
            ruleLabel={label}
            pendingChange={pendingChange}
            onRemove={onRemove}
            onCancel={onCancel}
          />
        )
      )}
    </View>
  )

  if (!onOpenDetail) return content

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={() => onOpenDetail(rule.id)}
      style={({ pressed }) => (pressed ? styles.pressed : undefined)}
    >
      {content}
    </Pressable>
  )
}

const useItemStyles = createThemedStyles((colors) => ({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    minHeight: 58,
    paddingVertical: 12,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  pressed: { opacity: 0.7 },
  appIcon: { width: 28, height: 28, borderRadius: 7 },
  texts: { flex: 1, minWidth: 0, gap: 3 },
}))
