import type { AppOption } from '@block-apps/core'
import { fontSize, spacing } from '@block-apps/design'
import { Image, Pressable, Text, View } from 'react-native'
import { MINIMUM_CONTROL_HEIGHT } from '../../../theme/controlSizes'
import { createThemedStyles } from '../../../theme/createThemedStyles'
import { useTextStyles } from '../../../theme/useTextStyles'
import { useThemeColors } from '../../../theme/useThemeColors'
import { SystemIcon } from '../../ui/SystemIcon'

type AppOptionRowProps = {
  option: AppOption
  iconUri?: string
  multiple?: boolean
  selected: boolean
  onSelect: (packageName: string) => void
}

export function AppOptionRow({ option, iconUri, multiple = false, selected, onSelect }: AppOptionRowProps) {
  const styles = useAppOptionStyles()
  const textStyles = useTextStyles()
  const colors = useThemeColors()
  const initial = (option.label.trim()[0] ?? '?').toUpperCase()

  return (
    <Pressable
      accessibilityRole={multiple ? 'checkbox' : 'radio'}
      accessibilityState={{ checked: selected }}
      onPress={() => onSelect(option.packageName)}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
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
      {multiple ? (
        <View style={[styles.check, selected && styles.checkSelected]}>
          {selected && <SystemIcon name="check" size={14} color={colors.onPrimary} />}
        </View>
      ) : (
        <View style={[styles.radio, selected && styles.radioSelected]}>
          {selected && <View style={styles.radioDot} />}
        </View>
      )}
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
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  pressed: { opacity: 0.7 },
  appIcon: { width: 28, height: 28, borderRadius: 7 },
  fallbackIcon: {
    width: 28,
    height: 28,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.sunken,
  },
  fallbackInitial: { fontSize: fontSize.label, fontWeight: '700', color: colors.mutedInk },
  label: { flex: 1 },
  radio: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.switchOff,
    borderRadius: 10,
  },
  radioSelected: { borderColor: colors.primary },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.primary },
  check: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.switchOff,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkSelected: { backgroundColor: colors.primary, borderColor: colors.primary },
}))
