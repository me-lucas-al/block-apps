import { useState } from 'react'
import { AccessForm } from '../../../components/forms/AccessForm'
import { CodeField } from '../../../components/forms/fields/CodeField'
import { useFormSubmission } from '../../../hooks/useFormSubmission'
import { describeAuthFailure } from '../../../login/failures/describeAuthFailure'
import { useServices } from '../../../services/ServicesContext'
import { ConfirmSignUpActions } from './ConfirmSignUpActions'

type ConfirmSignUpFormProps = {
  readonly email: string
  readonly onConfirmed: () => void
  readonly onReturnToLogin: () => void
}

function describeConfirmationFailure(failure: unknown): string {
  return describeAuthFailure(failure, 'Não foi possível confirmar a conta. Tente de novo.')
}

export function ConfirmSignUpForm({ email, onConfirmed, onReturnToLogin }: ConfirmSignUpFormProps) {
  const { authenticator } = useServices()
  const [code, setCode] = useState('')
  const { submitting, errorMessage, submitWith } = useFormSubmission(describeConfirmationFailure)

  const confirmAccount = async () => {
    await authenticator.confirmSignUp(email, code.trim())
    onConfirmed()
  }

  return (
    <div className="access card stack">
      <AccessForm
        title="Veja seu e-mail"
        introduction={`Enviamos um código de 6 números para ${email}.`}
        submitLabel="Confirmar conta"
        submittingLabel="Confirmando…"
        submitting={submitting}
        errorMessage={errorMessage}
        onSubmit={submitWith(confirmAccount)}
        secondaryActions={<ConfirmSignUpActions email={email} onReturnToLogin={onReturnToLogin} />}
      >
        <CodeField
          label="Código de confirmação"
          hint="O código vale por 24 horas."
          code={code}
          onCodeChange={setCode}
        />
      </AccessForm>
    </div>
  )
}
