import { type DayOfWeek, toggleDay } from '@block-apps/core'
import { fontSize, minimumTouchTarget, radius } from '@block-apps/design'
import { Pressable, Text, View } from 'react-native'
import { DAY_LABELS } from '../../../../schedule/dayLabels'
import { createThemedStyles } from '../../../../theme/createThemedStyles'

const LARGEST_LABEL_SCALE = 1.2

type DayChipsProps = {
  days: readonly DayOfWeek[]
  onChange: (days: DayOfWeek[]) => void
}

export function DayChips({ days, onChange }: DayChipsProps) {
  const styles = useDayChipStyles()

  return (
    <View style={styles.row}>
      {DAY_LABELS.map(({ day, shortName, fullName }) => {
        const selected = days.includes(day)
        return (
          <Pressable
            key={day}
            accessibilityRole="checkbox"
            accessibilityLabel={fullName}
            accessibilityState={{ checked: selected }}
            onPress={() => onChange(toggleDay(days, day))}
            style={styles.touchTarget}
          >
            <View style={[styles.chip, selected && styles.chipSelected]}>
              <Text
                maxFontSizeMultiplier={LARGEST_LABEL_SCALE}
                style={[styles.label, selected && styles.labelSelected]}
              >
                {shortName}
              </Text>
            </View>
          </Pressable>
        )
      })}
    </View>
  )
}

const useDayChipStyles = createThemedStyles((colors) => ({
  row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  touchTarget: { width: minimumTouchTarget, height: minimumTouchTarget, padding: 2 },
  chip: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.controlLine,
    borderRadius: radius.control,
  },
  chipSelected: { borderColor: colors.primary, backgroundColor: colors.primary },
  label: { fontSize: fontSize.caption, fontWeight: '600', color: colors.ink },
  labelSelected: { color: colors.onPrimary },
}))
