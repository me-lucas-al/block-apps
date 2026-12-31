import { describeApiFailure, type SecurityQuestionInput } from '@block-apps/api'
import { type FormEvent, useState } from 'react'
import { FormErrorMessage } from '../../../../components/forms/FormErrorMessage'
import { SubmitButton } from '../../../../components/forms/SubmitButton'
import { TextField } from '../../../../components/forms/fields/TextField'

const DEFAULT_QUESTIONS = [
  'Qual era o nome do seu primeiro animal de estimação?',
  'Em qual cidade você nasceu?',
  'Qual é o nome da sua primeira escola?',
]

type EnableRuleProtectionFormProps = {
  readonly onEnable: (
    password: string,
    questions: readonly SecurityQuestionInput[],
  ) => Promise<void>
}

export function EnableRuleProtectionForm({ onEnable }: EnableRuleProtectionFormProps) {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [questions, setQuestions] = useState<string[]>([...DEFAULT_QUESTIONS])
  const [answers, setAnswers] = useState<string[]>(['', '', ''])
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const updateItem = (setter: (updater: (list: string[]) => string[]) => void, index: number, value: string) =>
    setter((list) => list.map((item, position) => (position === index ? value : item)))

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (submitting) return
    if (password.length < 4) return setErrorMessage('A senha precisa ter pelo menos 4 caracteres.')
    if (password !== confirmPassword) return setErrorMessage('As senhas digitadas não coincidem.')
    setErrorMessage(null)
    setSubmitting(true)
    try {
      const payload = questions.map((question, index) => ({ question, answer: answers[index] ?? '' }))
      await onEnable(password, payload)
    } catch (failure) {
      setErrorMessage(describeApiFailure(failure))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="stack" onSubmit={(event) => void handleSubmit(event)}>
      <TextField
        label="Senha de proteção das regras"
        type="password"
        required
        minLength={4}
        autoComplete="new-password"
        value={password}
        onTextChange={setPassword}
      />
      <TextField
        label="Confirmar senha de proteção"
        type="password"
        required
        minLength={4}
        autoComplete="new-password"
        value={confirmPassword}
        onTextChange={setConfirmPassword}
      />
      <p className="muted">
        Cadastre 3 perguntas de recuperação para conseguir trocar a senha caso esqueça:
      </p>
      {questions.map((question, index) => (
        <div key={index} className="stack stack--snug">
          <TextField
            label={`Pergunta ${index + 1}`}
            required
            value={question}
            onTextChange={(value) => updateItem(setQuestions, index, value)}
          />
          <TextField
            label={`Resposta ${index + 1}`}
            required
            autoComplete="off"
            value={answers[index] ?? ''}
            onTextChange={(value) => updateItem(setAnswers, index, value)}
          />
        </div>
      ))}
      <FormErrorMessage errorMessage={errorMessage} />
      <SubmitButton label="Ativar proteção por senha" submittingLabel="Ativando…" submitting={submitting} />
    </form>
  )
}
