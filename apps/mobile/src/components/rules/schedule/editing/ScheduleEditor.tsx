import { BLANK_WINDOW, type TimeWindow } from '@block-apps/core'
import { spacing } from '@block-apps/design'
import { StyleSheet, Text, View } from 'react-native'
import { useTextStyles } from '../../../../theme/useTextStyles'
import { Button } from '../../../ui/button/Button'
import { WindowCard } from './WindowCard'

type ScheduleEditorProps = {
  windows: readonly TimeWindow[]
  onChange: (windows: TimeWindow[]) => void
}

export function ScheduleEditor({ windows, onChange }: ScheduleEditorProps) {
  const textStyles = useTextStyles()
  const replaceAt = (index: number, window: TimeWindow) =>
    onChange(windows.map((current, i) => (i === index ? window : current)))

  const removeAt = (index: number) => onChange(windows.filter((_, i) => i !== index))

  return (
    <View style={styles.container}>
      <Text style={textStyles.muted}>
        O acesso abre só nestes horários. No resto do tempo, fica bloqueado.
      </Text>
      {windows.map((window, index) => (
        <WindowCard
          key={index}
          window={window}
          position={index + 1}
          onChange={(updated) => replaceAt(index, updated)}
          onRemove={() => removeAt(index)}
        />
      ))}
      <Button
        label="Adicionar horário"
        variant="secondary"
        onPress={() => onChange([...windows, BLANK_WINDOW])}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { gap: spacing.md },
})
