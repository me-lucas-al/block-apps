import { describeApiFailure } from '@block-apps/api'
import { spacing } from '@block-apps/design'
import { useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { useRuleProtectionStatus } from '../../../hooks/useRuleProtection'
import { useTextStyles } from '../../../theme/useTextStyles'
import { useThemeColors } from '../../../theme/useThemeColors'
import { Notice } from '../../ui/Notice'
import { SystemIcon } from '../../ui/SystemIcon'
import { RuleProtectionBody, type RuleProtectionMode } from './RuleProtectionBody'

export function RuleProtectionSection() {
  const { status, loading, error, ruleProtection } = useRuleProtectionStatus()
  const [mode, setMode] = useState<RuleProtectionMode>('idle')
  const [password, setPassword] = useState('')
  const [actionError, setActionError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const textStyles = useTextStyles()
  const colors = useThemeColors()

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

  const toggleOpen = () => {
    if (loading || !status) return
    setMode(mode !== 'idle' ? 'idle' : status.enabled ? 'actions' : 'enable')
  }

  const subtitle = loading ? 'Verificando…' : status?.enabled ? 'Ativa · exige senha para editar' : 'Desativada'

  return (
    <View style={styles.container}>
      <Pressable accessibilityRole="button" onPress={toggleOpen} style={styles.row}>
        <SystemIcon name="lock-outline" size={21} color={status?.enabled ? colors.primary : colors.mutedInk} />
        <View style={styles.texts}>
          <Text style={textStyles.itemTitle}>Senha para editar regras</Text>
          <Text style={textStyles.muted}>{subtitle}</Text>
        </View>
        <SystemIcon name={mode === 'idle' ? 'chevron-right' : 'chevron-down'} size={18} color={colors.mutedInk} />
      </Pressable>
      <Notice message={error ?? actionError} tone="danger" />
      <RuleProtectionBody
        mode={mode}
        status={status}
        password={password}
        submitting={submitting}
        onPasswordChange={setPassword}
        onModeChange={setMode}
        onEnable={async (nextPassword, questions) => {
          await ruleProtection.enable(nextPassword, questions)
          setMode('idle')
        }}
        onRecover={async (answers, newPassword) => {
          await ruleProtection.recoverPassword(answers, newPassword)
          setMode('idle')
        }}
        onDisable={() => void handleDisable()}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { gap: spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 62, paddingVertical: 12 },
  texts: { flex: 1, minWidth: 0, gap: 3 },
})
