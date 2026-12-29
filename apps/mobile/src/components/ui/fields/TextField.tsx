import { useState } from 'react'
import { Text, TextInput, View } from 'react-native'
import type { TextInputProps } from 'react-native'
import { useThemeColors } from '../../../theme/useThemeColors'
import { useFieldStyles } from './useFieldStyles'

type TextFieldProps = Omit<TextInputProps, 'style' | 'onFocus' | 'onBlur' | 'accessibilityLabel'> & {
  label: string
  hint?: string
}

export function TextField({ label, hint, ...inputProps }: TextFieldProps) {
  const styles = useFieldStyles()
  const colors = useThemeColors()
  const [focused, setFocused] = useState(false)

  return (
    <View style={styles.field}>
      <Text style={styles.label} importantForAccessibility="no" accessibilityElementsHidden>
        {label}
      </Text>
      <TextInput
        accessibilityLabel={label}
        accessibilityHint={hint}
        autoCapitalize="none"
        placeholderTextColor={colors.mutedInk}
        {...inputProps}
        style={[styles.control, styles.inputText, focused && styles.focused]}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
      {hint && <Text style={styles.hint}>{hint}</Text>}
    </View>
  )
}
