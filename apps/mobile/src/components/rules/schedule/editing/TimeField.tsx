import { Pressable, Text, View } from 'react-native'
import { useFieldStyles } from '../../../ui/fields/useFieldStyles'

type TimeFieldProps = {
  label: string
  timeOfDay: string
  onOpenPicker: () => void
}

export function TimeField({ label, timeOfDay, onOpenPicker }: TimeFieldProps) {
  const styles = useFieldStyles()

  return (
    <View style={styles.field}>
      <Text style={styles.label} importantForAccessibility="no" accessibilityElementsHidden>
        {label}
      </Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${timeOfDay || 'não definido'}`}
        accessibilityHint="Abre o seletor de hora"
        onPress={onOpenPicker}
        style={({ pressed }) => [styles.control, pressed && styles.pressed]}
      >
        <Text style={timeOfDay ? styles.inputText : styles.blankText}>{timeOfDay || 'Escolher'}</Text>
      </Pressable>
    </View>
  )
}
