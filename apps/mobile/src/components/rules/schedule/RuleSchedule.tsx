import { type BlockRule, describeTimeWindow } from '@block-apps/core'
import { spacing } from '@block-apps/design'
import { StyleSheet, Text, View } from 'react-native'
import { useTextStyles } from '../../../theme/useTextStyles'
import { DayStrip } from './DayStrip'

type RuleScheduleProps = {
  rule: Pick<BlockRule, 'mode' | 'windows'>
}

export function RuleSchedule({ rule }: RuleScheduleProps) {
  const textStyles = useTextStyles()
  if (rule.mode === 'always') return <Text style={textStyles.muted}>Sempre bloqueado</Text>

  return (
    <View style={styles.windows}>
      {rule.windows.map((window, index) => (
        <View key={index} style={styles.window}>
          <Text style={textStyles.muted}>{`Liberado ${describeTimeWindow(window)}`}</Text>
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
