import { describeApiFailure } from '@block-apps/api'
import { spacing } from '@block-apps/design'
import { useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { useRuleProtectionStatus } from '../../../hooks/useRuleProtection'
import { useCardStyles } from '../../../theme/useCardStyles'
import { useTextStyles } from '../../../theme/useTextStyles'
import { Button } from '../../ui/button/Button'
import { TextField } from '../../ui/fields/TextField'
import { Notice } from '../../ui/Notice'
import { EnableRuleProtectionForm } from './EnableRuleProtectionForm'
import { RecoverRuleProtectionForm } from './RecoverRuleProtectionForm'

type SectionMode = 'idle' | 'enable' | 'disable' | 'recover'

export function RuleProtectionSection() {
  const { status, loading, error, ruleProtection } = useRuleProtectionStatus()
  const [mode, setMode] = useState<SectionMode>('idle')
  const [password, setPassword] = useState('')
  const [actionError, setActionError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const cardStyles = useCardStyles()
  const textStyles = useTextStyles()

  const handleDisable = async () => {
    if (submitting) return
    setActionError(null)
    setSubmitting(true)
    try {
      await ruleProtection.disable(password)
      setPassword('')
      setMode('idle')
    } catch (failure) {
      setActionError(describeApiFailure(failure))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <View style={[cardStyles.card, styles.card]}>
      <Text style={textStyles.itemTitle}>Proteção de regras por senha</Text>
      <Text style={textStyles.muted}>
        {loading
          ? 'Verificando…'
          : status?.enabled
            ? 'Ativa: toda alteração de regra exige senha.'
            : 'Desativada: ative para exigir senha ao mudar regras.'}
      </Text>
      <Notice message={error ?? actionError} tone="danger" />
      {!loading && status && !status.enabled && mode === 'idle' && (
        <Button label="Ativar proteção por senha" variant="secondary" onPress={() => setMode('enable')} />
      )}
      {mode === 'enable' && (
        <EnableRuleProtectionForm
          onCancel={() => setMode('idle')}
          onEnable={async (nextPassword, questions) => {
            await ruleProtection.enable(nextPassword, questions)
            setMode('idle')
          }}
        />
      )}
      {!loading && status?.enabled && mode === 'idle' && (
        <View style={styles.actions}>
          <Button label="Esqueci a senha" variant="secondary" onPress={() => setMode('recover')} />
          <Button label="Desativar proteção" variant="danger" onPress={() => setMode('disable')} />
        </View>
      )}
      {mode === 'recover' && status && (
        <RecoverRuleProtectionForm
          questions={status.questions}
          onCancel={() => setMode('idle')}
          onRecover={async (answers, newPassword) => {
            await ruleProtection.recoverPassword(answers, newPassword)
            setMode('idle')
          }}
        />
      )}
      {mode === 'disable' && (
        <View style={styles.actions}>
          <TextField label="Senha de proteção" secureTextEntry value={password} onChangeText={setPassword} />
          <Button label={submitting ? 'Desativando…' : 'Confirmar desativação'} variant="danger" busy={submitting} onPress={() => void handleDisable()} />
          <Button label="Cancelar" variant="secondary" disabled={submitting} onPress={() => setMode('idle')} />
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  card: { gap: spacing.sm },
  actions: { gap: spacing.sm },
})
