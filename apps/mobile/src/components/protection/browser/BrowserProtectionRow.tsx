import {
  BROWSER_PROTECTION_TEXTS,
  type BrowserProtectionTarget,
  type ProtectionState,
  describePendingChange,
} from '@block-apps/core'
import { StyleSheet, Text, View } from 'react-native'
import { colors } from '../../../theme'
import { Button } from '../../ui/Button'

type BrowserProtectionRowProps = {
  target: BrowserProtectionTarget
  state: ProtectionState
  onTurnOn: () => void
  onRequestTurnOff: (ruleId: string) => void
  onCancelTurnOff: (ruleId: string) => void
}

export function BrowserProtectionRow(props: BrowserProtectionRowProps) {
  const { target, state, onTurnOn, onRequestTurnOff, onCancelTurnOff } = props
  const { title, description } = BROWSER_PROTECTION_TEXTS[target]

  return (
    <View style={styles.row}>
      <View style={styles.texts}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
        {state.status === 'turningOff' && (
          <Text style={styles.description}>{describePendingChange(state.removal, new Date())}</Text>
        )}
      </View>
      {state.status === 'off' && <Button label="Ligar" onPress={onTurnOn} />}
      {state.status === 'on' && (
        <Button label="Desligar" variant="secondary" onPress={() => onRequestTurnOff(state.ruleId)} />
      )}
      {state.status === 'turningOff' && (
        <Button label="Cancelar" variant="secondary" onPress={() => onCancelTurnOff(state.ruleId)} />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  texts: { flex: 1, gap: 2 },
  title: { fontWeight: '600', color: colors.text },
  description: { color: colors.muted, fontSize: 12 },
})
