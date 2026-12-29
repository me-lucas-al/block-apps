import type { TimeWindow } from '@block-apps/core'
import { radius, spacing } from '@block-apps/design'
import { View } from 'react-native'
import { createThemedStyles } from '../../../../theme/createThemedStyles'
import { Button } from '../../../ui/button/Button'
import { DayStrip } from '../DayStrip'
import { DayChips } from './DayChips'
import { HourMarks } from './HourMarks'
import { WindowTimes } from './WindowTimes'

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
      <WindowTimes window={window} onChange={onChange} />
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
  day: { gap: spacing.xs },
}))
