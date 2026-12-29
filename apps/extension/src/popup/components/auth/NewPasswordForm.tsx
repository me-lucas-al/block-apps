import { useState } from 'react'
import { useFormSubmission } from '../../hooks/useFormSubmission'
import { useServices } from '../../services/ServicesContext'
import { AuthForm } from './AuthForm'
import { NewPasswordField } from './fields/NewPasswordField'

type Props = {
  readonly onCompleted: () => void
  readonly onCancel: () => void
}

export function NewPasswordForm({ onCompleted, onCancel }: Props) {
  const { authenticator } = useServices()
  const [newPassword, setNewPassword] = useState('')
  const { submitting, error, submitForm } = useFormSubmission('Falha ao redefinir senha.', async () => {
    await authenticator.respondToNewPassword?.(newPassword)
    onCompleted()
  })

  return (
    <AuthForm
      title="Nova senha"
      explanation="Defina uma nova senha para acessar sua conta."
      submitLabel="Salvar nova senha"
      submitting={submitting}
      error={error}
      onSubmit={submitForm}
      onCancel={onCancel}
    >
      <NewPasswordField password={newPassword} onPasswordChange={setNewPassword} />
    </AuthForm>
  )
}
