import { spacing } from '@block-apps/design'
import { useState } from 'react'
import { Modal, ScrollView, StyleSheet, Text, View } from 'react-native'
import { useRuleProtectionPrompt } from '../../../hooks/useRuleProtection'
import { useCardStyles } from '../../../theme/useCardStyles'
import { useTextStyles } from '../../../theme/useTextStyles'
import { useThemeColors } from '../../../theme/useThemeColors'
import { Button } from '../../ui/button/Button'
import { TextField } from '../../ui/fields/TextField'
import { Notice } from '../../ui/Notice'
import { RecoverRuleProtectionForm } from './RecoverRuleProtectionForm'

export function RuleProtectionPromptModal() {
  const prompt = useRuleProtectionPrompt()
  const [password, setPassword] = useState('')
  const [recovering, setRecovering] = useState(false)
  const cardStyles = useCardStyles()
  const textStyles = useTextStyles()
  const colors = useThemeColors()

  if (!prompt) return null

  const close = () => {
    setPassword('')
    setRecovering(false)
    prompt.cancel()
  }

  const confirm = () => {
    if (!password) return
    const entered = password
    setPassword('')
    prompt.submitPassword(entered)
  }

  return (
    <Modal visible transparent animationType="fade" onRequestClose={close}>
      <View style={[styles.backdrop, { backgroundColor: colors.canvas }]}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={[cardStyles.card, styles.dialog]}>
            <Text style={textStyles.itemTitle}>
              {recovering ? 'Recuperar senha de proteção' : 'Digite a senha de proteção'}
            </Text>
            {recovering ? (
              <RecoverRuleProtectionForm
                questions={prompt.questions}
                onCancel={() => setRecovering(false)}
                onRecover={async (answers, newPassword) => {
                  await prompt.recoverPassword(answers, newPassword)
                  setRecovering(false)
                }}
              />
            ) : (
              <View style={styles.form}>
                <TextField label="Senha de proteção" secureTextEntry value={password} onChangeText={setPassword} />
                <Notice message={prompt.errorMessage} tone="danger" />
                <Button label="Confirmar" onPress={confirm} />
                <Button label="Esqueci a senha" variant="secondary" onPress={() => setRecovering(true)} />
                <Button label="Cancelar" variant="secondary" onPress={close} />
              </View>
            )}
          </View>
        </ScrollView>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, justifyContent: 'center', padding: spacing.lg },
  scrollContent: { flexGrow: 1, justifyContent: 'center' },
  dialog: { gap: spacing.md },
  form: { gap: spacing.sm },
})
