import { describePasswordResetFailure } from '@block-apps/api'
import { useState } from 'react'
import { ErrorNotice } from '../components/feedback/ErrorNotice'
import { NewPasswordField } from '../components/forms/NewPasswordField'
import { SubmitButton } from '../components/forms/SubmitButton'
import { TextField } from '../components/forms/TextField'
import { AuthCard } from '../components/layout/AuthCard'
import { useFormSubmission } from '../hooks/useFormSubmission'
import { useServices } from '../services/ServicesContext'

type Props = {
  readonly email: string
  readonly onCompleted: () => void
  readonly onCancel: () => void
}

export function ResetPasswordConfirmation({ email, onCompleted, onCancel }: Props) {
  const { authenticator } = useServices()
  const [code, setCode] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const { submitting, error, submitForm } = useFormSubmission(async () => {
    await authenticator.confirmPasswordReset?.(email, code.trim(), newPassword)
    onCompleted()
  }, describePasswordResetFailure)

  return (
    <AuthCard title="Redefinir senha" explanation={<>Código enviado para <strong>{email}</strong>.</>}>
      <form className="stack" onSubmit={submitForm}>
        <TextField label="Código recebido" type="text" className="input--code" inputMode="numeric"
          autoComplete="one-time-code" required value={code} onTextChange={setCode} />
        <NewPasswordField password={newPassword} onPasswordChange={setNewPassword} />
        <ErrorNotice message={error} />
        <SubmitButton label="Salvar nova senha" submittingLabel="Salvando…" submitting={submitting} />
        <button type="button" className="button button--text" onClick={onCancel}>Voltar ao login</button>
      </form>
    </AuthCard>
  )
}
