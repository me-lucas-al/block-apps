import { useState } from 'react'
import { useFormSubmission } from '../../hooks/useFormSubmission'
import { useServices } from '../../services/ServicesContext'
import { describePasswordChangeFailure } from '../../users/adminErrorMessage'
import { ErrorNotice } from '../feedback/ErrorNotice'
import { NewPasswordField } from '../forms/NewPasswordField'
import { SubmitButton } from '../forms/SubmitButton'
import { TextField } from '../forms/TextField'

export function ChangePasswordForm() {
  const { profile: profileGateway } = useServices()
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [changed, setChanged] = useState(false)
  const { submitting, error, submitForm } = useFormSubmission(async () => {
    setChanged(false)
    await profileGateway.changePassword(currentPassword, newPassword)
    setCurrentPassword('')
    setNewPassword('')
    setChanged(true)
  }, describePasswordChangeFailure)

  return (
    <form className="card stack" onSubmit={submitForm}>
      <h2>Trocar senha</h2>
      <TextField label="Senha atual" type="password" autoComplete="current-password" required maxLength={72}
        value={currentPassword} onTextChange={setCurrentPassword} />
      <NewPasswordField password={newPassword} onPasswordChange={setNewPassword} />
      <ErrorNotice message={error} />
      {changed && <p className="notice notice--success" role="status">Senha trocada.</p>}
      <SubmitButton label="Trocar senha" submittingLabel="Trocando…" submitting={submitting} />
    </form>
  )
}
