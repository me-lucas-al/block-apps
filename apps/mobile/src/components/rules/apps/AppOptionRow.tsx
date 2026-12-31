import type { AppOption } from '@block-apps/core'
import { fontSize, radius, spacing } from '@block-apps/design'
import { Image, Pressable, Text, View } from 'react-native'
import { MINIMUM_CONTROL_HEIGHT } from '../../../theme/controlSizes'
import { createThemedStyles } from '../../../theme/createThemedStyles'
import { useTextStyles } from '../../../theme/useTextStyles'

type AppOptionRowProps = {
  option: AppOption
  iconUri?: string
  selected: boolean
  onSelect: (packageName: string) => void
}

export function AppOptionRow({ option, iconUri, selected, onSelect }: AppOptionRowProps) {
  const styles = useAppOptionStyles()
  const textStyles = useTextStyles()
  const initial = (option.label.trim()[0] ?? '?').toUpperCase()

  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      onPress={() => onSelect(option.packageName)}
      style={({ pressed }) => [styles.row, pressed && styles.pressed, selected && styles.selected]}
    >
      {iconUri ? (
        <Image source={{ uri: iconUri }} style={styles.appIcon} />
      ) : (
        <View style={styles.fallbackIcon}>
          <Text style={styles.fallbackInitial}>{initial}</Text>
        </View>
      )}
      <Text numberOfLines={1} style={[textStyles.itemTitle, styles.label]}>
        {option.label}
      </Text>
      <View style={[styles.radio, selected && styles.radioSelected]}>
        {selected && <View style={styles.radioDot} />}
      </View>
    </Pressable>
  )
}

const useAppOptionStyles = createThemedStyles((colors) => ({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    minHeight: MINIMUM_CONTROL_HEIGHT + spacing.xs,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: 'transparent',
    borderRadius: radius.control,
  },
  pressed: { backgroundColor: colors.sunken },
  selected: { borderColor: colors.primary, backgroundColor: colors.surface },
  appIcon: { width: 36, height: 36, borderRadius: 10 },
  fallbackIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.sunken,
  },
  fallbackInitial: { fontSize: fontSize.body, fontWeight: '700', color: colors.mutedInk },
  label: { flex: 1 },
  radio: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.controlLine,
    borderRadius: 10,
  },
  radioSelected: { borderColor: colors.primary },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.primary },
}))
