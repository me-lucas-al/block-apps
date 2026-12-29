import { useState } from 'react'
import { ErrorNotice } from '../components/feedback/ErrorNotice'
import { AuthenticatorCodeField } from '../components/forms/AuthenticatorCodeField'
import { SubmitButton } from '../components/forms/SubmitButton'
import { AuthCard } from '../components/layout/AuthCard'
import { TotpQrCode } from '../components/totp/TotpQrCode'
import { TOTP_SETUP_EXPLANATION, TOTP_SETUP_TITLE } from '../components/totp/totpSetupTexts'
import { useFormSubmission } from '../hooks/useFormSubmission'
import { useServices } from '../services/ServicesContext'

type Props = {
  readonly email: string
  readonly secretCode: string
  readonly onCompleted: () => void
  readonly onCancel: () => void
}

export function MfaSetupScreen({ email, secretCode, onCompleted, onCancel }: Props) {
  const { authenticator } = useServices()
  const [code, setCode] = useState('')
  const { submitting, error, submitForm } = useFormSubmission(async () => {
    await authenticator.respondToMfaSetup?.(code.trim())
    onCompleted()
  })

  return (
    <AuthCard title={TOTP_SETUP_TITLE} explanation={TOTP_SETUP_EXPLANATION}>
      <form className="stack" onSubmit={submitForm}>
        <TotpQrCode email={email} secret={secretCode} />
        <AuthenticatorCodeField code={code} onCodeChange={setCode} />
        <ErrorNotice message={error} />
        <SubmitButton label="Ativar verificação" submittingLabel="Ativando…" submitting={submitting} />
        <button type="button" className="button button--text" onClick={onCancel}>Voltar ao login</button>
      </form>
    </AuthCard>
  )
}
