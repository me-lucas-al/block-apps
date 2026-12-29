import { describePasswordResetFailure } from '@block-apps/api'
import { useState } from 'react'
import { useFormSubmission } from '../../hooks/useFormSubmission'
import { useServices } from '../../services/ServicesContext'
import { AuthForm } from './AuthForm'
import { CodeField } from './fields/CodeField'
import { NewPasswordField } from './fields/NewPasswordField'

type Props = {
  readonly email: string
  readonly onCancel: () => void
  readonly onCompleted: () => void
}

export function ResetPasswordForm({ email, onCancel, onCompleted }: Props) {
  const { authenticator } = useServices()
  const [code, setCode] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const { submitting, error, submitForm } = useFormSubmission('Falha ao redefinir senha.', async () => {
    await authenticator.confirmPasswordReset?.(email, code.trim(), newPassword)
    onCompleted()
  }, describePasswordResetFailure)

  return (
    <AuthForm
      title="Redefinir senha"
      explanation={<>Código enviado para <strong>{email}</strong>.</>}
      submitLabel="Salvar senha"
      submitting={submitting}
      error={error}
      onSubmit={submitForm}
      onCancel={onCancel}
    >
      <CodeField label="Código recebido" code={code} onCodeChange={setCode} />
      <NewPasswordField password={newPassword} onPasswordChange={setNewPassword} />
    </AuthForm>
  )
}
