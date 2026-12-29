import { useState } from 'react'
import { AccessForm } from '../../../components/forms/AccessForm'
import { BackToLoginButton } from '../../../components/forms/BackToLoginButton'
import { NewPasswordField } from '../../../components/forms/fields/NewPasswordField'
import { useFormSubmission } from '../../../hooks/useFormSubmission'
import { describeChallengeFailure } from '../../../login/failures/describeChallengeFailure'
import { useServices } from '../../../services/ServicesContext'

type NewPasswordFormProps = {
  readonly onReturnToLogin: () => void
}

export function NewPasswordForm({ onReturnToLogin }: NewPasswordFormProps) {
  const { authenticator } = useServices()
  const [newPassword, setNewPassword] = useState('')
  const { submitting, errorMessage, submitWith } = useFormSubmission(describeChallengeFailure)

  return (
    <div className="access card stack">
      <AccessForm
        title="Defina uma nova senha"
        introduction="Sua senha atual é temporária. Escolha uma nova para entrar."
        submitLabel="Salvar senha e entrar"
        submittingLabel="Salvando…"
        submitting={submitting}
        errorMessage={errorMessage}
        onSubmit={submitWith(() => authenticator.respondToNewPassword(newPassword))}
        secondaryActions={<BackToLoginButton onReturnToLogin={onReturnToLogin} />}
      >
        <NewPasswordField label="Nova senha" password={newPassword} onPasswordChange={setNewPassword} />
      </AccessForm>
    </div>
  )
}
