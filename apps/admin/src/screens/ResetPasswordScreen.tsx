import { describePasswordResetFailure } from '@block-apps/api'
import { useState } from 'react'
import { ErrorNotice } from '../components/feedback/ErrorNotice'
import { SubmitButton } from '../components/forms/SubmitButton'
import { TextField } from '../components/forms/TextField'
import { AuthCard } from '../components/layout/AuthCard'
import { useFormSubmission } from '../hooks/useFormSubmission'
import { useServices } from '../services/ServicesContext'
import { ResetPasswordConfirmation } from './ResetPasswordConfirmation'

type Props = {
  readonly initialEmail: string
  readonly onCompleted: () => void
  readonly onCancel: () => void
}

export function ResetPasswordScreen({ initialEmail, onCompleted, onCancel }: Props) {
  const { authenticator } = useServices()
  const [email, setEmail] = useState(initialEmail)
  const [codeSent, setCodeSent] = useState(false)
  const { submitting, error, submitForm } = useFormSubmission(async () => {
    await authenticator.requestPasswordReset?.(email.trim())
    setCodeSent(true)
  }, describePasswordResetFailure)

  if (codeSent) {
    return <ResetPasswordConfirmation email={email.trim()} onCompleted={onCompleted} onCancel={onCancel} />
  }

  return (
    <AuthCard title="Recuperar senha" explanation="Enviaremos um código para o seu e-mail.">
      <form className="stack" onSubmit={submitForm}>
        <TextField label="E-mail" type="email" required autoComplete="username" value={email} onTextChange={setEmail} />
        <ErrorNotice message={error} />
        <SubmitButton label="Enviar código" submittingLabel="Enviando…" submitting={submitting} />
        <button type="button" className="button button--text" onClick={onCancel}>Voltar ao login</button>
      </form>
    </AuthCard>
  )
}
