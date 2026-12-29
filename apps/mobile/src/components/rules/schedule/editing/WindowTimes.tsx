import type { TimeWindow } from '@block-apps/core'
import { spacing } from '@block-apps/design'
import { useState } from 'react'
import { Platform, StyleSheet, View } from 'react-native'
import { openAndroidTimePicker } from '../../../../schedule/openAndroidTimePicker'
import { IosTimePicker } from './IosTimePicker'
import { TimeField } from './TimeField'

type WindowEdge = 'start' | 'end'

const EDGE_FIELDS: ReadonlyArray<{ readonly edge: WindowEdge; readonly label: string }> = [
  { edge: 'start', label: 'Abre às' },
  { edge: 'end', label: 'Fecha às' },
]

type WindowTimesProps = {
  window: TimeWindow
  onChange: (window: TimeWindow) => void
}

export function WindowTimes({ window, onChange }: WindowTimesProps) {
  const [edgeOnIosPicker, setEdgeOnIosPicker] = useState<WindowEdge | null>(null)

  const saveTime = (edge: WindowEdge, timeOfDay: string) => {
    setEdgeOnIosPicker(null)
    onChange({ ...window, [edge]: timeOfDay })
  }

  const openPickerFor = (edge: WindowEdge) => {
    if (Platform.OS === 'ios') return setEdgeOnIosPicker(edge === edgeOnIosPicker ? null : edge)
    openAndroidTimePicker(window[edge], (timeOfDay) => saveTime(edge, timeOfDay))
  }

  return (
    <View style={styles.container}>
      <View style={styles.fields}>
        {EDGE_FIELDS.map(({ edge, label }) => (
          <View key={edge} style={styles.field}>
            <TimeField label={label} timeOfDay={window[edge]} onOpenPicker={() => openPickerFor(edge)} />
          </View>
        ))}
      </View>
      {edgeOnIosPicker && (
        <IosTimePicker
          key={edgeOnIosPicker}
          chosenTime={window[edgeOnIosPicker]}
          onTimeChosen={(timeOfDay) => saveTime(edgeOnIosPicker, timeOfDay)}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { gap: spacing.md },
  fields: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  field: { flexGrow: 1, flexBasis: 120 },
})
