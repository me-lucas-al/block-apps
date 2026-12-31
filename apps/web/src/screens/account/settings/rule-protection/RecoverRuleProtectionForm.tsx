import { describeApiFailure } from '@block-apps/api'
import { type FormEvent, useState } from 'react'
import { FormErrorMessage } from '../../../../components/forms/FormErrorMessage'
import { SubmitButton } from '../../../../components/forms/SubmitButton'
import { TextField } from '../../../../components/forms/fields/TextField'

type RecoverRuleProtectionFormProps = {
  readonly questions: readonly string[]
  readonly onRecover: (answers: readonly string[], newPassword: string) => Promise<void>
  readonly onCancel?: () => void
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
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const updateAnswer = (index: number, value: string) =>
    setAnswers((list) => list.map((item, position) => (position === index ? value : item)))

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (submitting) return
    if (newPassword.length < 4) return setErrorMessage('A nova senha precisa ter pelo menos 4 caracteres.')
    if (newPassword !== confirmPassword) return setErrorMessage('As senhas digitadas não coincidem.')
    setErrorMessage(null)
    setSubmitting(true)
    try {
      await onRecover(answers, newPassword)
    } catch (failure) {
      setErrorMessage(describeApiFailure(failure))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="stack" onSubmit={(event) => void handleSubmit(event)}>
      <p className="muted">Responda as 3 perguntas de recuperação para definir uma nova senha:</p>
      {questions.map((question, index) => (
        <TextField
          key={question}
          label={question}
          required
          autoComplete="off"
          value={answers[index] ?? ''}
          onTextChange={(value) => updateAnswer(index, value)}
        />
      ))}
      <TextField
        label="Nova senha de proteção"
        type="password"
        required
        minLength={4}
        autoComplete="new-password"
        value={newPassword}
        onTextChange={setNewPassword}
      />
      <TextField
        label="Confirmar nova senha"
        type="password"
        required
        minLength={4}
        autoComplete="new-password"
        value={confirmPassword}
        onTextChange={setConfirmPassword}
      />
      <FormErrorMessage errorMessage={errorMessage} />
      <div className="row">
        {onCancel && (
          <button type="button" className="button button--quiet" disabled={submitting} onClick={onCancel}>
            Voltar
          </button>
        )}
        <SubmitButton label="Redefinir senha" submittingLabel="Salvando…" submitting={submitting} />
      </div>
    </form>
  )
}
