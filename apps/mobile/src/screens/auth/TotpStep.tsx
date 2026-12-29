import { useState } from 'react'
import { AuthForm } from '../../components/auth/AuthForm'
import { CodeField } from '../../components/auth/CodeField'
import { useFormSubmission } from '../../login/useFormSubmission'
import { useServices } from '../../services/ServicesContext'

type TotpStepProps = {
  readonly onCompleted: () => void
  readonly onBack: () => void
}

export function TotpStep({ onCompleted, onBack }: TotpStepProps) {
  const { authenticator } = useServices()
  const [totpCode, setTotpCode] = useState('')
  const { submitting, error, submitForm } = useFormSubmission('Código inválido.')

  const confirmTotpCode = () =>
    void submitForm(async () => {
      await authenticator.respondToMfaCode?.(totpCode.trim())
      onCompleted()
    })

  return (
    <AuthForm
      title="Verificação em duas etapas"
      explanation="Abra seu app autenticador e copie o código."
      submitLabel="Confirmar"
      submittingLabel="Confirmando…"
      submitting={submitting}
      error={error}
      onSubmit={confirmTotpCode}
      onBack={onBack}
    >
      <CodeField
        label="Código de 6 dígitos"
        code={totpCode}
        onCodeChange={setTotpCode}
        onSubmit={confirmTotpCode}
      />
    </AuthForm>
  )
}
