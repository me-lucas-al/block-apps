import { DateTimePickerAndroid } from '@react-native-community/datetimepicker'
import { buildPickerStart } from './buildPickerStart'
import { formatTimeOfDay } from './formatTimeOfDay'

export function openAndroidTimePicker(
  chosenTime: string,
  onTimeChosen: (timeOfDay: string) => void,
): void {
  DateTimePickerAndroid.open({
    mode: 'time',
    is24Hour: true,
    value: buildPickerStart(chosenTime),
    positiveButton: { label: 'Confirmar' },
    negativeButton: { label: 'Cancelar' },
    onValueChange: (_event, moment) => onTimeChosen(formatTimeOfDay(moment)),
    onDismiss: () => undefined,
  })
}
