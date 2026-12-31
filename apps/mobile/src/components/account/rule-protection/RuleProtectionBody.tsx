import type { useRuleProtectionStatus } from '../../../hooks/useRuleProtection'
import { StyleSheet, View } from 'react-native'
import { Button } from '../../ui/button/Button'
import { TextField } from '../../ui/fields/TextField'
import { EnableRuleProtectionForm } from './EnableRuleProtectionForm'
import { RecoverRuleProtectionForm } from './RecoverRuleProtectionForm'

export type RuleProtectionMode = 'idle' | 'actions' | 'enable' | 'disable' | 'recover'

type RuleProtectionBodyProps = {
  mode: RuleProtectionMode
  status: ReturnType<typeof useRuleProtectionStatus>['status']
  password: string
  submitting: boolean
  onPasswordChange: (value: string) => void
  onModeChange: (mode: RuleProtectionMode) => void
  onEnable: (password: string, questions: Parameters<EnableHandler>[1]) => Promise<void>
  onRecover: (answers: Parameters<RecoverHandler>[0], password: string) => Promise<void>
  onDisable: () => void
}

type EnableHandler = Parameters<typeof EnableRuleProtectionForm>[0]['onEnable']
type RecoverHandler = Parameters<typeof RecoverRuleProtectionForm>[0]['onRecover']

export function RuleProtectionBody(props: RuleProtectionBodyProps) {
  const { mode, status, password, submitting, onModeChange } = props

  if (mode === 'enable') {
    return <EnableRuleProtectionForm onCancel={() => onModeChange('idle')} onEnable={props.onEnable} />
  }
  if (mode === 'actions') {
    return (
      <View style={styles.actions}>
        <Button label="Esqueci a senha" variant="secondary" onPress={() => onModeChange('recover')} />
        <Button label="Desativar proteção" variant="danger" onPress={() => onModeChange('disable')} />
      </View>
    )
  }
  if (mode === 'recover' && status) {
    return (
      <RecoverRuleProtectionForm
        questions={status.questions}
        onCancel={() => onModeChange('idle')}
        onRecover={props.onRecover}
      />
    )
  }
  if (mode === 'disable') {
    return (
      <View style={styles.actions}>
        <TextField label="Senha de proteção" secureTextEntry value={password} onChangeText={props.onPasswordChange} />
        <Button
          label={submitting ? 'Desativando…' : 'Confirmar desativação'}
          variant="danger"
          busy={submitting}
          onPress={props.onDisable}
        />
        <Button label="Cancelar" variant="secondary" disabled={submitting} onPress={() => onModeChange('idle')} />
      </View>
    )
  }
  return null
}

const styles = StyleSheet.create({
  actions: { gap: 8, paddingBottom: 8 },
})
