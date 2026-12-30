import { useState } from 'react'
import { AccessForm } from '../../../components/forms/AccessForm'
import { CodeField } from '../../../components/forms/fields/CodeField'
import { useFormSubmission } from '../../../hooks/useFormSubmission'
import { describeAuthFailure } from '../../../login/failures/describeAuthFailure'
import { useServices } from '../../../services/ServicesContext'
import { ConfirmSignUpActions } from './ConfirmSignUpActions'

type ConfirmSignUpFormProps = {
  readonly email: string
  readonly codeJustSent: boolean
  readonly onConfirmed: () => void
  readonly onReturnToLogin: () => void
}

function describeConfirmationFailure(failure: unknown): string {
  return describeAuthFailure(failure, 'Não foi possível confirmar a conta. Tente de novo.')
}

function describeSentCode(email: string, codeJustSent: boolean): string {
  if (codeJustSent) return `Enviamos um código de 6 números para ${email}.`
  return `A conta de ${email} ainda não foi confirmada. Digite o código do cadastro ou peça outro.`
}

export function ConfirmSignUpForm(props: ConfirmSignUpFormProps) {
  const { email, codeJustSent, onConfirmed, onReturnToLogin } = props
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
        introduction={describeSentCode(email, codeJustSent)}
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
