import { useState } from 'react'
import { ErrorNotice } from '../components/feedback/ErrorNotice'
import { AuthenticatorCodeField } from '../components/forms/AuthenticatorCodeField'
import { SubmitButton } from '../components/forms/SubmitButton'
import { AuthCard } from '../components/layout/AuthCard'
import { TotpQrCode } from '../components/totp/TotpQrCode'
import { TOTP_SETUP_EXPLANATION, TOTP_SETUP_TITLE } from '../components/totp/totpSetupTexts'
import { useFormSubmission } from '../hooks/useFormSubmission'
import { useTotpEnrollment } from '../hooks/useTotpEnrollment'

type Props = {
  readonly email: string
  readonly onEnrolled: () => void
}

export function TotpEnrollmentScreen({ email, onEnrolled }: Props) {
  const { secret, error: loadError, confirm } = useTotpEnrollment()
  const [code, setCode] = useState('')
  const { submitting, error, submitForm } = useFormSubmission(async () => {
    await confirm(code.trim())
    onEnrolled()
  })

  return (
    <AuthCard title={TOTP_SETUP_TITLE} explanation={TOTP_SETUP_EXPLANATION}>
      <form className="stack" onSubmit={submitForm}>
        <ErrorNotice message={loadError} />
        {secret && <TotpQrCode email={email} secret={secret} />}
        <AuthenticatorCodeField code={code} onCodeChange={setCode} />
        <ErrorNotice message={error} />
        <SubmitButton label="Ativar verificação" submittingLabel="Ativando…" submitting={submitting} disabled={!secret} />
      </form>
    </AuthCard>
  )
}
