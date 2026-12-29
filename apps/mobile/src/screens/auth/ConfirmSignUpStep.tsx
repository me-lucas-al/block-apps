import { useState } from 'react'
import { AuthForm } from '../../components/auth/AuthForm'
import { CodeField } from '../../components/auth/CodeField'
import { useFormSubmission } from '../../login/useFormSubmission'
import { useServices } from '../../services/ServicesContext'

type ConfirmSignUpStepProps = {
  readonly email: string
  readonly onCompleted: () => void
  readonly onBack: () => void
}

export function ConfirmSignUpStep({ email, onCompleted, onBack }: ConfirmSignUpStepProps) {
  const { authenticator } = useServices()
  const [code, setCode] = useState('')
  const { submitting, error, submitForm } = useFormSubmission('Não foi possível confirmar a conta.')

  const confirmSignUp = () =>
    void submitForm(async () => {
      await authenticator.confirmSignUp?.(email, code.trim())
      onCompleted()
    })

  return (
    <AuthForm
      title="Confirmar conta"
      explanation={`Enviamos um código para ${email}.`}
      submitLabel="Confirmar"
      submittingLabel="Confirmando…"
      submitting={submitting}
      error={error}
      onSubmit={confirmSignUp}
      onBack={onBack}
    >
      <CodeField label="Código de 6 dígitos" code={code} onCodeChange={setCode} onSubmit={confirmSignUp} />
    </AuthForm>
  )
}
