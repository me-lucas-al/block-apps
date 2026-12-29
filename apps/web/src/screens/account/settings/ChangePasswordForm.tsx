import { useState } from 'react'
import { describePasswordChangeFailure } from '../../../account/password/describePasswordChangeFailure'
import { FormErrorMessage } from '../../../components/forms/FormErrorMessage'
import { NewPasswordField } from '../../../components/forms/fields/NewPasswordField'
import { SubmitButton } from '../../../components/forms/SubmitButton'
import { TextField } from '../../../components/forms/fields/TextField'
import { useLostSessionReport } from '../../../hooks/session/useLostSessionReport'
import { useFormSubmission } from '../../../hooks/useFormSubmission'
import { useServices } from '../../../services/ServicesContext'

type ChangePasswordFormProps = {
  readonly email: string
  readonly onSessionLost: (notice: string) => void
}

export function ChangePasswordForm({ email, onSessionLost }: ChangePasswordFormProps) {
  const { authenticator } = useServices()
  const reportLostSession = useLostSessionReport(onSessionLost)
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [passwordChanged, setPasswordChanged] = useState(false)
  const { submitting, errorMessage, submitWith } = useFormSubmission(describePasswordChangeFailure)

  const changePassword = async () => {
    setPasswordChanged(false)
    try {
      await authenticator.changePassword(currentPassword, newPassword)
    } catch (failure) {
      await reportLostSession(failure)
      throw failure
    }
    setCurrentPassword('')
    setNewPassword('')
    setPasswordChanged(true)
  }

  return (
    <form className="password-form stack" onSubmit={submitWith(changePassword)}>
      <input type="email" autoComplete="username" value={email} readOnly hidden />
      <TextField
        label="Senha atual"
        type="password"
        required
        autoComplete="current-password"
        value={currentPassword}
        onTextChange={setCurrentPassword}
      />
      <NewPasswordField label="Nova senha" password={newPassword} onPasswordChange={setNewPassword} />
      <FormErrorMessage errorMessage={errorMessage} />
      <div role="status" className="live-region">
        {passwordChanged && <p className="notice notice--success">Senha trocada.</p>}
      </div>
      <SubmitButton label="Trocar senha" submittingLabel="Trocando senha…" submitting={submitting} />
    </form>
  )
}
