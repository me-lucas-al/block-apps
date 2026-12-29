import { Pressable, StyleSheet, Text } from 'react-native'
import { colors } from '../../theme'

type ButtonProps = {
  label: string
  onPress: () => void
  variant?: 'primary' | 'secondary'
  size?: 'regular' | 'large'
  disabled?: boolean
}

export function Button({ label, onPress, variant = 'primary', size = 'regular', disabled }: ButtonProps) {
  const isPrimary = variant === 'primary'
  const isLarge = size === 'large'
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={[
        styles.base,
        isLarge && styles.large,
        isPrimary ? styles.primary : styles.secondary,
        disabled && styles.disabled,
      ]}
    >
      <Text style={[isPrimary ? styles.primaryLabel : styles.secondaryLabel, isLarge && styles.largeLabel]}>
        {label}
      </Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  base: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 8, alignItems: 'center' },
  large: { minHeight: 48, justifyContent: 'center' },
  primary: { backgroundColor: colors.primary },
  secondary: { backgroundColor: colors.surface },
  disabled: { opacity: 0.5 },
  primaryLabel: { color: colors.onPrimary, fontWeight: '600' },
  secondaryLabel: { color: colors.text, fontWeight: '600' },
  largeLabel: { fontSize: 16, textAlign: 'center' },
})
