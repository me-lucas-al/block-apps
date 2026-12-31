import { describeApiFailure } from '@block-apps/api'
import { spacing } from '@block-apps/design'
import { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { Button } from '../../ui/button/Button'
import { TextField } from '../../ui/fields/TextField'
import { Notice } from '../../ui/Notice'

type RecoverRuleProtectionFormProps = {
  readonly questions: readonly string[]
  readonly onRecover: (answers: readonly string[], newPassword: string) => Promise<void>
  readonly onCancel: () => void
}

export function RecoverRuleProtectionForm({
  questions,
  onRecover,
  onCancel,
}: RecoverRuleProtectionFormProps) {
  const [answers, setAnswers] = useState<string[]>(() => questions.map(() => ''))
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async () => {
    if (submitting) return
    if (newPassword.length < 4) return setError('A nova senha precisa ter pelo menos 4 caracteres.')
    if (newPassword !== confirmPassword) return setError('As senhas digitadas não coincidem.')
    setError(null)
    setSubmitting(true)
    try {
      await onRecover(answers, newPassword)
    } catch (failure) {
      setError(describeApiFailure(failure))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <View style={styles.form}>
      {questions.map((question, index) => (
        <TextField
          key={question}
          label={question}
          value={answers[index] ?? ''}
          onChangeText={(value) =>
            setAnswers((list) => list.map((item, position) => (position === index ? value : item)))
          }
        />
      ))}
      <TextField label="Nova senha" secureTextEntry value={newPassword} onChangeText={setNewPassword} />
      <TextField label="Confirmar nova senha" secureTextEntry value={confirmPassword} onChangeText={setConfirmPassword} />
      <Notice message={error} tone="danger" />
      <Button label={submitting ? 'Salvando…' : 'Redefinir senha'} busy={submitting} onPress={() => void handleSubmit()} />
      <Button label="Voltar" variant="secondary" disabled={submitting} onPress={onCancel} />
    </View>
  )
}

const styles = StyleSheet.create({
  form: { gap: spacing.sm },
})
