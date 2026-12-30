import { useState } from 'react'
import { AccessForm } from '../../../components/forms/AccessForm'
import { BackToLoginButton } from '../../../components/forms/BackToLoginButton'
import { CodeField } from '../../../components/forms/fields/CodeField'
import { NewPasswordField } from '../../../components/forms/fields/NewPasswordField'
import { useFormSubmission } from '../../../hooks/useFormSubmission'
import { describeResetFailure } from '../../../login/failures/describeResetFailure'
import { useServices } from '../../../services/ServicesContext'

type SaveNewPasswordFormProps = {
  readonly email: string
  readonly onPasswordReset: () => void
  readonly onReturnToLogin: () => void
}

export function SaveNewPasswordForm(props: SaveNewPasswordFormProps) {
  const { authenticator } = useServices()
  const [code, setCode] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const { submitting, errorMessage, submitWith } = useFormSubmission(describeResetFailure)

  const saveNewPassword = async () => {
    await authenticator.confirmPasswordReset(props.email, code.trim(), newPassword)
    props.onPasswordReset()
  }

  return (
    <div className="access card stack">
      <AccessForm
        title="Escolha a senha nova"
        introduction={`Se existir uma conta com ${props.email}, o código chega em alguns minutos.`}
        submitLabel="Salvar senha"
        submittingLabel="Salvando…"
        submitting={submitting}
        errorMessage={errorMessage}
        onSubmit={submitWith(saveNewPassword)}
        secondaryActions={<BackToLoginButton onReturnToLogin={props.onReturnToLogin} />}
      >
        <CodeField
          label="Código recebido"
          hint="O código vale por 1 hora."
          code={code}
          onCodeChange={setCode}
        />
        <NewPasswordField label="Nova senha" password={newPassword} onPasswordChange={setNewPassword} />
      </AccessForm>
    </div>
  )
}
