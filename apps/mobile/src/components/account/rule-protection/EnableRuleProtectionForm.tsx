import { describeApiFailure, type SecurityQuestionInput } from '@block-apps/api'
import { spacing } from '@block-apps/design'
import { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { Button } from '../../ui/button/Button'
import { TextField } from '../../ui/fields/TextField'
import { Notice } from '../../ui/Notice'

const DEFAULT_QUESTIONS = [
  'Nome do seu primeiro animal de estimação?',
  'Cidade onde você nasceu?',
  'Nome da sua primeira escola?',
]

type EnableRuleProtectionFormProps = {
  readonly onEnable: (
    password: string,
    questions: readonly SecurityQuestionInput[],
  ) => Promise<void>
  readonly onCancel: () => void
}

export function EnableRuleProtectionForm({ onEnable, onCancel }: EnableRuleProtectionFormProps) {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [questions, setQuestions] = useState<string[]>([...DEFAULT_QUESTIONS])
  const [answers, setAnswers] = useState<string[]>(['', '', ''])
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const updateItem = (setter: (fn: (items: string[]) => string[]) => void, index: number, value: string) =>
    setter((items) => items.map((item, position) => (position === index ? value : item)))

  const handleSubmit = async () => {
    if (submitting) return
    if (password.length < 4) return setError('A senha precisa ter pelo menos 4 caracteres.')
    if (password !== confirmPassword) return setError('As senhas digitadas não coincidem.')
    setError(null)
    setSubmitting(true)
    try {
      await onEnable(
        password,
        questions.map((question, index) => ({ question, answer: answers[index] ?? '' })),
      )
    } catch (failure) {
      setError(describeApiFailure(failure))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <View style={styles.form}>
      <TextField label="Senha de proteção" secureTextEntry value={password} onChangeText={setPassword} />
      <TextField label="Confirmar senha" secureTextEntry value={confirmPassword} onChangeText={setConfirmPassword} />
      {questions.map((question, index) => (
        <View key={index} style={styles.questionGroup}>
          <TextField label={`Pergunta ${index + 1}`} value={question} onChangeText={(value) => updateItem(setQuestions, index, value)} />
          <TextField label={`Resposta ${index + 1}`} value={answers[index] ?? ''} onChangeText={(value) => updateItem(setAnswers, index, value)} />
        </View>
      ))}
      <Notice message={error} tone="danger" />
      <Button label={submitting ? 'Ativando…' : 'Ativar proteção'} busy={submitting} onPress={() => void handleSubmit()} />
      <Button label="Cancelar" variant="secondary" disabled={submitting} onPress={onCancel} />
    </View>
  )
}

const styles = StyleSheet.create({
  form: { gap: spacing.sm },
  questionGroup: { gap: spacing.xs },
})
