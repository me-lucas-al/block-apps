import { useState } from 'react'
import { AccessForm } from '../../../components/forms/AccessForm'
import { BackToLoginButton } from '../../../components/forms/BackToLoginButton'
import { CodeField } from '../../../components/forms/fields/CodeField'
import { useFormSubmission } from '../../../hooks/useFormSubmission'
import { describeChallengeFailure } from '../../../login/failures/describeChallengeFailure'
import { useServices } from '../../../services/ServicesContext'

type TotpFormProps = {
  readonly onReturnToLogin: () => void
}

export function TotpForm({ onReturnToLogin }: TotpFormProps) {
  const { authenticator } = useServices()
  const [totpCode, setTotpCode] = useState('')
  const { submitting, errorMessage, submitWith } = useFormSubmission(describeChallengeFailure)

  return (
    <div className="access card stack">
      <AccessForm
        title="Verificação em duas etapas"
        introduction="Digite o código de 6 dígitos do seu app autenticador."
        submitLabel="Verificar e entrar"
        submittingLabel="Verificando…"
        submitting={submitting}
        errorMessage={errorMessage}
        onSubmit={submitWith(() => authenticator.respondToMfaCode(totpCode.trim()))}
        secondaryActions={<BackToLoginButton onReturnToLogin={onReturnToLogin} />}
      >
        <CodeField label="Código do autenticador" code={totpCode} onCodeChange={setTotpCode} />
      </AccessForm>
    </div>
  )
}
