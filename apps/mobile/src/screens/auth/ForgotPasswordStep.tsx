import { describePasswordResetFailure } from '@block-apps/api'
import { useState } from 'react'
import { AuthForm } from '../../components/auth/AuthForm'
import { EmailField } from '../../components/auth/EmailField'
import { useFormSubmission } from '../../login/useFormSubmission'
import { useServices } from '../../services/ServicesContext'
import { ResetPasswordStep } from './ResetPasswordStep'

type ForgotPasswordStepProps = {
  readonly initialEmail: string
  readonly onBack: () => void
  readonly onCompleted: () => void
}

export function ForgotPasswordStep({ initialEmail, onBack, onCompleted }: ForgotPasswordStepProps) {
  const { authenticator } = useServices()
  const [email, setEmail] = useState(initialEmail)
  const [codeSent, setCodeSent] = useState(false)
  const { submitting, error, submitForm } = useFormSubmission(
    'Não foi possível enviar o código.',
    describePasswordResetFailure,
  )

  const requestResetCode = () =>
    void submitForm(async () => {
      await authenticator.requestPasswordReset?.(email.trim())
      setCodeSent(true)
    })

  if (codeSent) return <ResetPasswordStep email={email.trim()} onBack={onBack} onCompleted={onCompleted} />

  return (
    <AuthForm
      title="Recuperar senha"
      explanation="Enviaremos um código para o seu e-mail."
      submitLabel="Enviar código"
      submittingLabel="Enviando…"
      submitting={submitting}
      error={error}
      onSubmit={requestResetCode}
      onBack={onBack}
    >
      <EmailField email={email} onEmailChange={setEmail} />
    </AuthForm>
  )
}
