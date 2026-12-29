import type { BlockMode, TimeWindow } from '@block-apps/core'
import { spacing } from '@block-apps/design'
import { StyleSheet, View } from 'react-native'
import { SegmentedControl } from '../../ui/SegmentedControl'
import { ScheduleEditor } from '../schedule/editing/ScheduleEditor'

const MODE_OPTIONS = [
  { choice: 'always', label: 'Bloquear sempre' },
  { choice: 'schedule', label: 'Permitir em horários' },
] as const

type RuleModeSelectorProps = {
  mode: BlockMode
  windows: TimeWindow[]
  onModeChange: (mode: BlockMode) => void
  onWindowsChange: (windows: TimeWindow[]) => void
}

export function RuleModeSelector(props: RuleModeSelectorProps) {
  const { mode, windows, onModeChange, onWindowsChange } = props

  return (
    <View style={styles.container}>
      <SegmentedControl
        accessibilityLabel="Quando bloquear"
        options={MODE_OPTIONS}
        selectedChoice={mode}
        onSelect={onModeChange}
      />
      {mode === 'schedule' && <ScheduleEditor windows={windows} onChange={onWindowsChange} />}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { gap: spacing.md },
})
