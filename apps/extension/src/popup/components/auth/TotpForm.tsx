import { useState } from 'react'
import { useFormSubmission } from '../../hooks/useFormSubmission'
import { useServices } from '../../services/ServicesContext'
import { AuthForm } from './AuthForm'
import { CodeField } from './fields/CodeField'

type Props = {
  readonly onCompleted: () => void
  readonly onCancel: () => void
}

export function TotpForm({ onCompleted, onCancel }: Props) {
  const { authenticator } = useServices()
  const [totpCode, setTotpCode] = useState('')
  const { submitting, error, submitForm } = useFormSubmission('Código inválido.', async () => {
    await authenticator.respondToMfaCode?.(totpCode.trim())
    onCompleted()
  })

  return (
    <AuthForm
      title="Confirme que é você"
      explanation="Digite o código que aparece no seu app autenticador."
      submitLabel="Confirmar código"
      submitting={submitting}
      error={error}
      onSubmit={submitForm}
      onCancel={onCancel}
    >
      <CodeField label="Código de 6 dígitos" code={totpCode} onCodeChange={setTotpCode} />
    </AuthForm>
  )
}
