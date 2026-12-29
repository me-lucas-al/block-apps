import { useState } from 'react'
import { AuthForm } from '../../components/auth/AuthForm'
import { NewPasswordField } from '../../components/auth/NewPasswordField'
import { useFormSubmission } from '../../login/useFormSubmission'
import { useServices } from '../../services/ServicesContext'

type NewPasswordStepProps = {
  readonly onCompleted: () => void
  readonly onBack: () => void
}

export function NewPasswordStep({ onCompleted, onBack }: NewPasswordStepProps) {
  const { authenticator } = useServices()
  const [password, setPassword] = useState('')
  const { submitting, error, submitForm } = useFormSubmission('Não foi possível salvar a senha.')

  const saveNewPassword = () =>
    void submitForm(async () => {
      await authenticator.respondToNewPassword?.(password)
      onCompleted()
    })

  return (
    <AuthForm
      title="Nova senha"
      explanation="Defina uma nova senha para sua conta."
      submitLabel="Salvar nova senha"
      submittingLabel="Salvando…"
      submitting={submitting}
      error={error}
      onSubmit={saveNewPassword}
      onBack={onBack}
    >
      <NewPasswordField password={password} onPasswordChange={setPassword} onSubmit={saveNewPassword} />
    </AuthForm>
  )
}
