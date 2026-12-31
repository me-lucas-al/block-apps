import { describeApiFailure } from '@block-apps/api'
import { type FormEvent, useState } from 'react'
import { ErrorNotice } from '../../layout/ErrorNotice'
import { TextField } from '../../layout/TextField'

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

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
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
    <form className="stack" onSubmit={(event) => void handleSubmit(event)}>
      {questions.map((question, index) => (
        <TextField
          key={question}
          id={`rp-rec-${index}`}
          label={question}
          value={answers[index] ?? ''}
          onTextChange={(value) => setAnswers((list) => list.map((item, position) => (position === index ? value : item)))}
          required
        />
      ))}
      <TextField id="rp-rec-new" label="Nova senha" type="password" value={newPassword} onTextChange={setNewPassword} required />
      <TextField id="rp-rec-confirm" label="Confirmar nova senha" type="password" value={confirmPassword} onTextChange={setConfirmPassword} required />
      <ErrorNotice message={error} />
      <div className="row">
        <button type="button" className="button button--quiet" disabled={submitting} onClick={onCancel}>Voltar</button>
        <button type="submit" className="button" disabled={submitting}>{submitting ? 'Salvando…' : 'Redefinir'}</button>
      </div>
    </form>
  )
}
