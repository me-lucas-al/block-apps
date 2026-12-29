import { describePasswordResetFailure } from '@block-apps/api'
import { useState } from 'react'
import { AuthForm } from '../../components/auth/AuthForm'
import { CodeField } from '../../components/auth/CodeField'
import { NewPasswordField } from '../../components/auth/NewPasswordField'
import { useFormSubmission } from '../../login/useFormSubmission'
import { useServices } from '../../services/ServicesContext'

type ResetPasswordStepProps = {
  readonly email: string
  readonly onBack: () => void
  readonly onCompleted: () => void
}

export function ResetPasswordStep({ email, onBack, onCompleted }: ResetPasswordStepProps) {
  const { authenticator } = useServices()
  const [code, setCode] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const { submitting, error, submitForm } = useFormSubmission(
    'Não foi possível salvar a senha.',
    describePasswordResetFailure,
  )

  const saveResetPassword = () =>
    void submitForm(async () => {
      await authenticator.confirmPasswordReset?.(email, code.trim(), newPassword)
      onCompleted()
    })

  return (
    <AuthForm
      title="Redefinir senha"
      explanation={`Enviamos um código para ${email}.`}
      submitLabel="Salvar senha"
      submittingLabel="Salvando…"
      submitting={submitting}
      error={error}
      onSubmit={saveResetPassword}
      onBack={onBack}
    >
      <CodeField label="Código recebido" code={code} onCodeChange={setCode} />
      <NewPasswordField
        password={newPassword}
        onPasswordChange={setNewPassword}
        onSubmit={saveResetPassword}
      />
    </AuthForm>
  )
}
