import { useState } from 'react'
import { ErrorNotice } from '../components/feedback/ErrorNotice'
import { NewPasswordField } from '../components/forms/NewPasswordField'
import { SubmitButton } from '../components/forms/SubmitButton'
import { TextField } from '../components/forms/TextField'
import { AuthCard } from '../components/layout/AuthCard'
import { useFormSubmission } from '../hooks/useFormSubmission'
import { useSignOut } from '../hooks/useSignOut'
import { useServices } from '../services/ServicesContext'
import { describePasswordChangeFailure } from '../users/adminErrorMessage'

type PasswordChangeScreenProps = {
  onPasswordChanged: () => Promise<void>
}

export function PasswordChangeScreen({ onPasswordChanged }: PasswordChangeScreenProps) {
  const { profile: profileGateway } = useServices()
  const signOut = useSignOut()
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const { submitting, error, submitForm } = useFormSubmission(async () => {
    await profileGateway.changePassword(currentPassword, newPassword)
    await onPasswordChanged()
  }, describePasswordChangeFailure)

  return (
    <AuthCard title="Defina uma nova senha" explanation="Informe a senha temporária e escolha uma nova para continuar.">
      <form className="stack" onSubmit={submitForm}>
        <TextField label="Senha atual" type="password" required maxLength={72} autoComplete="current-password"
          value={currentPassword} onTextChange={setCurrentPassword} />
        <NewPasswordField password={newPassword} onPasswordChange={setNewPassword} />
        <ErrorNotice message={error} />
        <SubmitButton label="Salvar e continuar" submittingLabel="Salvando…" submitting={submitting} />
        <button type="button" className="button button--text" onClick={() => void signOut()}>Sair</button>
      </form>
    </AuthCard>
  )
}
