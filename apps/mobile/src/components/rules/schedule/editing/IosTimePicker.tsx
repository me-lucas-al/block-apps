import DateTimePicker from '@react-native-community/datetimepicker'
import { useState } from 'react'
import { View } from 'react-native'
import { buildPickerStart } from '../../../../schedule/buildPickerStart'
import { formatTimeOfDay } from '../../../../schedule/formatTimeOfDay'
import { Button } from '../../../ui/button/Button'

type IosTimePickerProps = {
  chosenTime: string
  onTimeChosen: (timeOfDay: string) => void
}

export function IosTimePicker({ chosenTime, onTimeChosen }: IosTimePickerProps) {
  const [moment, setMoment] = useState(() => buildPickerStart(chosenTime))

  return (
    <View>
      <DateTimePicker
        mode="time"
        display="spinner"
        locale="pt-BR"
        value={moment}
        onValueChange={(_event, nextMoment) => setMoment(nextMoment)}
      />
      <Button
        label={`Usar ${formatTimeOfDay(moment)}`}
        variant="secondary"
        onPress={() => onTimeChosen(formatTimeOfDay(moment))}
      />
    </View>
  )
}
