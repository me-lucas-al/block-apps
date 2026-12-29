import { fontSize, radius, spacing } from '@block-apps/design'
import { Pressable, Text, View } from 'react-native'
import { MINIMUM_CONTROL_HEIGHT } from '../../theme/controlSizes'
import { createThemedStyles } from '../../theme/createThemedStyles'

type SegmentedControlProps<Choice extends string> = {
  accessibilityLabel: string
  options: ReadonlyArray<{ readonly choice: Choice; readonly label: string }>
  selectedChoice: Choice
  onSelect: (choice: Choice) => void
}

export function SegmentedControl<Choice extends string>(props: SegmentedControlProps<Choice>) {
  const { accessibilityLabel, options, selectedChoice, onSelect } = props
  const styles = useSegmentedStyles()

  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={accessibilityLabel} style={styles.track}>
      {options.map(({ choice, label }) => {
        const selected = choice === selectedChoice
        return (
          <Pressable
            key={choice}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
            onPress={() => onSelect(choice)}
            style={({ pressed }) => [
              styles.option,
              pressed && styles.optionPressed,
              selected && styles.optionSelected,
            ]}
          >
            <Text style={[styles.label, selected && styles.labelSelected]}>{label}</Text>
          </Pressable>
        )
      })}
    </View>
  )
}

const useSegmentedStyles = createThemedStyles((colors) => ({
  track: {
    flexDirection: 'row',
    gap: spacing.xs,
    padding: spacing.xs,
    borderRadius: radius.control + spacing.xs,
    backgroundColor: colors.sunken,
  },
  option: {
    flex: 1,
    minHeight: MINIMUM_CONTROL_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xs,
    borderRadius: radius.control,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  optionPressed: { backgroundColor: colors.line },
  optionSelected: { backgroundColor: colors.surface, borderColor: colors.controlLine },
  label: { fontSize: fontSize.label, fontWeight: '600', textAlign: 'center', color: colors.mutedInk },
  labelSelected: { color: colors.primary },
}))
