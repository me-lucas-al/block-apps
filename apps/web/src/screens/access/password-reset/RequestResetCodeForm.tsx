import { useState } from 'react'
import { AccessForm } from '../../../components/forms/AccessForm'
import { BackToLoginButton } from '../../../components/forms/BackToLoginButton'
import { TextField } from '../../../components/forms/fields/TextField'
import { useFormSubmission } from '../../../hooks/useFormSubmission'
import { describeResetFailure } from '../../../login/failures/describeResetFailure'
import { useServices } from '../../../services/ServicesContext'

type RequestResetCodeFormProps = {
  readonly initialEmail: string
  readonly onCodeSent: (email: string) => void
  readonly onReturnToLogin: () => void
}

export function RequestResetCodeForm(props: RequestResetCodeFormProps) {
  const { authenticator } = useServices()
  const [email, setEmail] = useState(props.initialEmail)
  const { submitting, errorMessage, submitWith } = useFormSubmission(describeResetFailure)

  const requestResetCode = async () => {
    await authenticator.requestPasswordReset(email.trim())
    props.onCodeSent(email.trim())
  }

  return (
    <div className="access card stack">
      <AccessForm
        title="Recuperar senha"
        introduction="Enviaremos um código para o e-mail da sua conta."
        submitLabel="Enviar código"
        submittingLabel="Enviando…"
        submitting={submitting}
        errorMessage={errorMessage}
        onSubmit={submitWith(requestResetCode)}
        secondaryActions={<BackToLoginButton onReturnToLogin={props.onReturnToLogin} />}
      >
        <TextField
          label="E-mail"
          type="email"
          required
          autoComplete="username"
          value={email}
          onTextChange={setEmail}
        />
      </AccessForm>
    </div>
  )
}
