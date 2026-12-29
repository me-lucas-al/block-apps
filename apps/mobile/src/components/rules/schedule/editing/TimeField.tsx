import { useState } from 'react'
import { Platform, Pressable, Text, View } from 'react-native'
import { openAndroidTimePicker } from '../../../../schedule/openAndroidTimePicker'
import { useFieldStyles } from '../../../ui/fields/useFieldStyles'
import { IosTimePicker } from './IosTimePicker'

type TimeFieldProps = {
  label: string
  timeOfDay: string
  onTimeChosen: (timeOfDay: string) => void
}

export function TimeField({ label, timeOfDay, onTimeChosen }: TimeFieldProps) {
  const styles = useFieldStyles()
  const [showsIosPicker, setShowsIosPicker] = useState(false)

  const openTimePicker = () => {
    if (Platform.OS === 'ios') return setShowsIosPicker(!showsIosPicker)
    openAndroidTimePicker(timeOfDay, onTimeChosen)
  }

  const saveIosTime = (chosenTime: string) => {
    setShowsIosPicker(false)
    onTimeChosen(chosenTime)
  }

  return (
    <View style={styles.field}>
      <Text style={styles.label} importantForAccessibility="no" accessibilityElementsHidden>
        {label}
      </Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${timeOfDay || 'não definido'}`}
        accessibilityHint="Abre o seletor de hora"
        onPress={openTimePicker}
        style={({ pressed }) => [styles.control, pressed && styles.pressed]}
      >
        <Text style={timeOfDay ? styles.inputText : styles.blankText}>{timeOfDay || 'Escolher'}</Text>
      </Pressable>
      {showsIosPicker && <IosTimePicker chosenTime={timeOfDay} onTimeChosen={saveIosTime} />}
    </View>
  )
}
