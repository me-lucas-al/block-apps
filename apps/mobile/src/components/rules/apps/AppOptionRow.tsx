import type { AppOption } from '@block-apps/core'
import { fontSize, radius, spacing } from '@block-apps/design'
import { Pressable, Text, View } from 'react-native'
import { MINIMUM_CONTROL_HEIGHT } from '../../../theme/controlSizes'
import { createThemedStyles } from '../../../theme/createThemedStyles'
import { useTextStyles } from '../../../theme/useTextStyles'

type AppOptionRowProps = {
  option: AppOption
  selected: boolean
  onSelect: (packageName: string) => void
}

function describeOption(option: AppOption): string {
  if (option.installed) return 'Instalado'
  return option.suggested ? 'Sugestão, não instalado' : 'Pacote não verificado'
}

export function AppOptionRow({ option, selected, onSelect }: AppOptionRowProps) {
  const styles = useAppOptionStyles()
  const textStyles = useTextStyles()

  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      onPress={() => onSelect(option.packageName)}
      style={({ pressed }) => [styles.row, pressed && styles.pressed, selected && styles.selected]}
    >
      <View style={[styles.radio, selected && styles.radioSelected]}>
        {selected && <View style={styles.radioDot} />}
      </View>
      <View style={styles.texts}>
        <Text style={textStyles.itemTitle}>{option.label}</Text>
        <Text style={styles.detail}>{option.packageName}</Text>
        <Text style={styles.detail}>{describeOption(option)}</Text>
      </View>
    </Pressable>
  )
}

const useAppOptionStyles = createThemedStyles((colors) => ({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    minHeight: MINIMUM_CONTROL_HEIGHT,
    padding: spacing.sm,
    borderWidth: 1,
    borderColor: 'transparent',
    borderRadius: radius.control,
  },
  pressed: { backgroundColor: colors.sunken },
  selected: { borderColor: colors.primary, backgroundColor: colors.surface },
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
  texts: { flex: 1 },
  detail: { fontSize: fontSize.caption, color: colors.mutedInk },
}))
