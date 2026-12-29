import { useState } from 'react'
import { useFormSubmission } from '../../hooks/useFormSubmission'
import { useServices } from '../../services/ServicesContext'
import { AuthForm } from './AuthForm'
import { CodeField } from './fields/CodeField'

type Props = {
  readonly email: string
  readonly onConfirmed: () => void
  readonly onCancel: () => void
}

export function ConfirmSignUpForm({ email, onConfirmed, onCancel }: Props) {
  const { authenticator } = useServices()
  const [code, setCode] = useState('')
  const { submitting, error, submitForm } = useFormSubmission('Falha na confirmação.', async () => {
    await authenticator.confirmSignUp?.(email, code.trim())
    onConfirmed()
  })

  return (
    <AuthForm
      title="Confirme sua conta"
      explanation={<>Digite o código enviado para <strong>{email}</strong>.</>}
      submitLabel="Confirmar"
      submitting={submitting}
      error={error}
      onSubmit={submitForm}
      onCancel={onCancel}
    >
      <CodeField label="Código de confirmação" code={code} onCodeChange={setCode} />
    </AuthForm>
  )
}
