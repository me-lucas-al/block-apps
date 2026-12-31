import { describeApiFailure, type SecurityQuestionInput } from '@block-apps/api'
import { type FormEvent, useState } from 'react'
import { ErrorNotice } from '../../layout/ErrorNotice'
import { TextField } from '../../layout/TextField'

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

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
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
    <form className="stack" onSubmit={(event) => void handleSubmit(event)}>
      <TextField id="rp-pw" label="Senha de proteção" type="password" value={password} onTextChange={setPassword} required />
      <TextField id="rp-pw-confirm" label="Confirmar senha" type="password" value={confirmPassword} onTextChange={setConfirmPassword} required />
      {questions.map((question, index) => (
        <div key={index} className="stack">
          <TextField id={`rp-q-${index}`} label={`Pergunta ${index + 1}`} value={question} onTextChange={(value) => updateItem(setQuestions, index, value)} required />
          <TextField id={`rp-a-${index}`} label={`Resposta ${index + 1}`} value={answers[index] ?? ''} onTextChange={(value) => updateItem(setAnswers, index, value)} required />
        </div>
      ))}
      <ErrorNotice message={error} />
      <div className="row">
        <button type="button" className="button button--quiet" disabled={submitting} onClick={onCancel}>Cancelar</button>
        <button type="submit" className="button" disabled={submitting}>{submitting ? 'Ativando…' : 'Ativar'}</button>
      </div>
    </form>
  )
}
