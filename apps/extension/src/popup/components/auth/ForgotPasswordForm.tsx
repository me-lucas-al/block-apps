import { describePasswordResetFailure } from '@block-apps/api'
import { useState } from 'react'
import { useFormSubmission } from '../../hooks/useFormSubmission'
import { useServices } from '../../services/ServicesContext'
import { TextField } from '../layout/TextField'
import { AuthForm } from './AuthForm'
import { ResetPasswordForm } from './ResetPasswordForm'

type Props = {
  readonly initialEmail: string
  readonly onCancel: () => void
  readonly onCompleted: () => void
}

export function ForgotPasswordForm({ initialEmail, onCancel, onCompleted }: Props) {
  const { authenticator } = useServices()
  const [email, setEmail] = useState(initialEmail)
  const [codeSent, setCodeSent] = useState(false)
  const { submitting, error, submitForm } = useFormSubmission('Falha ao solicitar código.', async () => {
    await authenticator.requestPasswordReset?.(email.trim())
    setCodeSent(true)
  }, describePasswordResetFailure)

  if (codeSent) {
    return <ResetPasswordForm email={email.trim()} onCancel={onCancel} onCompleted={onCompleted} />
  }

  return (
    <AuthForm
      title="Recuperar senha"
      explanation="Enviaremos um código para o seu e-mail."
      submitLabel="Enviar código"
      submitting={submitting}
      error={error}
      onSubmit={submitForm}
      onCancel={onCancel}
    >
      <TextField label="E-mail" type="email" autoComplete="username" required value={email} onTextChange={setEmail} />
    </AuthForm>
  )
}
