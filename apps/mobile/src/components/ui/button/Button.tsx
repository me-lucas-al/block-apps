import { Pressable, Text } from 'react-native'
import { useThemeColors } from '../../../theme/useThemeColors'
import { SystemIcon, type SystemIconName } from '../SystemIcon'
import { useButtonStyles } from './useButtonStyles'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'

type ButtonProps = {
  label: string
  onPress: () => void
  variant?: ButtonVariant
  icon?: SystemIconName
  disabled?: boolean
  busy?: boolean
  accessibilityLabel?: string
}

export function Button(props: ButtonProps) {
  const { label, onPress, variant = 'primary', icon, disabled = false, busy = false, accessibilityLabel } = props
  const styles = useButtonStyles()
  const colors = useThemeColors()
  const inactive = disabled || busy
  const iconColor =
    variant === 'primary'
      ? colors.onPrimary
      : variant === 'danger'
        ? colors.danger
        : variant === 'ghost'
          ? colors.mutedInk
          : colors.ink

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: inactive, busy }}
      disabled={inactive}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        pressed && styles[`${variant}Pressed`],
        inactive && styles.disabled,
      ]}
    >
      {icon && <SystemIcon name={icon} size={18} color={iconColor} />}
      <Text style={[styles.label, styles[`${variant}Label`]]}>{label}</Text>
    </Pressable>
  )
}
