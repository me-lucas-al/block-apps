import { Pressable, Text } from 'react-native'
import { useButtonStyles } from './useButtonStyles'

type ButtonProps = {
  label: string
  onPress: () => void
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  disabled?: boolean
  busy?: boolean
  accessibilityLabel?: string
}

export function Button(props: ButtonProps) {
  const { label, onPress, variant = 'primary', disabled = false, busy = false, accessibilityLabel } = props
  const styles = useButtonStyles()
  const inactive = disabled || busy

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
      <Text style={[styles.label, styles[`${variant}Label`]]}>{label}</Text>
    </Pressable>
  )
}
