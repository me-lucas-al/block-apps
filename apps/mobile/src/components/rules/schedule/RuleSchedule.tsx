import { type BlockRule, describeTimeWindow } from '@block-apps/core'
import { spacing } from '@block-apps/design'
import { StyleSheet, Text, View } from 'react-native'
import { createThemedStyles } from '../../../theme/createThemedStyles'
import { fontFamily } from '../../../theme/fonts'
import { useTextStyles } from '../../../theme/useTextStyles'
import { DayStrip } from './DayStrip'

type RuleScheduleProps = {
  rule: Pick<BlockRule, 'mode' | 'windows'>
  compact?: boolean
}

export function RuleSchedule({ rule, compact = false }: RuleScheduleProps) {
  const textStyles = useTextStyles()
  const amberStyles = useAmberStyles()
  if (rule.mode === 'always') return <Text style={textStyles.muted}>Sempre bloqueado</Text>

  const [first] = rule.windows
  if (compact && first) {
    const extra = rule.windows.length > 1 ? ` (+${rule.windows.length - 1})` : ''
    return (
      <Text numberOfLines={1} style={amberStyles.scheduleText}>
        {`Permitido ${first.start}–${first.end}${extra}`}
      </Text>
    )
  }

  return (
    <View style={styles.windows}>
      {rule.windows.map((window, index) => (
        <View key={index} style={styles.window}>
          <Text style={amberStyles.scheduleText}>{`Permitido ${describeTimeWindow(window)}`}</Text>
          <DayStrip window={window} />
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  windows: { gap: spacing.sm },
  window: { gap: spacing.xs },
})

const useAmberStyles = createThemedStyles((colors) => ({
  scheduleText: {
    fontFamily: fontFamily.bodyMedium,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500',
    color: colors.onOpeningSoft,
  },
}))
