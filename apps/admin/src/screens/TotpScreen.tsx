import { useState } from 'react'
import { ErrorNotice } from '../components/feedback/ErrorNotice'
import { AuthenticatorCodeField } from '../components/forms/AuthenticatorCodeField'
import { SubmitButton } from '../components/forms/SubmitButton'
import { AuthCard } from '../components/layout/AuthCard'
import { useFormSubmission } from '../hooks/useFormSubmission'
import { useServices } from '../services/ServicesContext'

type Props = {
  readonly onCompleted: () => void
  readonly onCancel: () => void
}

export function TotpScreen({ onCompleted, onCancel }: Props) {
  const { authenticator } = useServices()
  const [code, setCode] = useState('')
  const { submitting, error, submitForm } = useFormSubmission(async () => {
    await authenticator.respondToMfaCode?.(code.trim())
    onCompleted()
  })

  return (
    <AuthCard title="Confirme que é você" explanation="Digite o código que aparece no seu app autenticador.">
      <form className="stack" onSubmit={submitForm}>
        <AuthenticatorCodeField code={code} onCodeChange={setCode} />
        <ErrorNotice message={error} />
        <SubmitButton label="Verificar e entrar" submittingLabel="Verificando…" submitting={submitting} />
        <button type="button" className="button button--text" onClick={onCancel}>Voltar ao login</button>
      </form>
    </AuthCard>
  )
}
