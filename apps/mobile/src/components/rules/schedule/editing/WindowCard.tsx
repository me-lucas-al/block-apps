import type { TimeWindow } from '@block-apps/core'
import { radius, spacing } from '@block-apps/design'
import { View } from 'react-native'
import { createThemedStyles } from '../../../../theme/createThemedStyles'
import { Button } from '../../../ui/button/Button'
import { DayStrip } from '../DayStrip'
import { DayChips } from './DayChips'
import { HourMarks } from './HourMarks'
import { TimeField } from './TimeField'

type WindowCardProps = {
  window: TimeWindow
  position: number
  onChange: (window: TimeWindow) => void
  onRemove: () => void
}

export function WindowCard({ window, position, onChange, onRemove }: WindowCardProps) {
  const styles = useWindowCardStyles()

  return (
    <View style={styles.card}>
      <DayChips days={window.days} onChange={(days) => onChange({ ...window, days })} />
      <View style={styles.times}>
        <View style={styles.time}>
          <TimeField
            label="Abre às"
            timeOfDay={window.start}
            onTimeChosen={(start) => onChange({ ...window, start })}
          />
        </View>
        <View style={styles.time}>
          <TimeField
            label="Fecha às"
            timeOfDay={window.end}
            onTimeChosen={(end) => onChange({ ...window, end })}
          />
        </View>
      </View>
      <View style={styles.day}>
        <DayStrip window={window} />
        <HourMarks />
      </View>
      <Button
        label="Remover horário"
        accessibilityLabel={`Remover horário ${position}`}
        variant="danger"
        onPress={onRemove}
      />
    </View>
  )
}

const useWindowCardStyles = createThemedStyles((colors) => ({
  card: {
    gap: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.card,
    backgroundColor: colors.surface,
  },
  times: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  time: { flexGrow: 1, flexBasis: 120 },
  day: { gap: spacing.xs },
}))
