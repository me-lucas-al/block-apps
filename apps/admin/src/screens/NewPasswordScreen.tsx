import { useState } from 'react'
import { ErrorNotice } from '../components/feedback/ErrorNotice'
import { NewPasswordField } from '../components/forms/NewPasswordField'
import { SubmitButton } from '../components/forms/SubmitButton'
import { AuthCard } from '../components/layout/AuthCard'
import { useFormSubmission } from '../hooks/useFormSubmission'
import { useServices } from '../services/ServicesContext'

type Props = {
  readonly onCompleted: () => void
  readonly onCancel: () => void
}

export function NewPasswordScreen({ onCompleted, onCancel }: Props) {
  const { authenticator } = useServices()
  const [password, setPassword] = useState('')
  const { submitting, error, submitForm } = useFormSubmission(async () => {
    await authenticator.respondToNewPassword?.(password)
    onCompleted()
  })

  return (
    <AuthCard title="Defina uma nova senha" explanation="Sua senha temporária expirou ou este é seu primeiro acesso.">
      <form className="stack" onSubmit={submitForm}>
        <NewPasswordField password={password} onPasswordChange={setPassword} />
        <ErrorNotice message={error} />
        <SubmitButton label="Salvar e entrar" submittingLabel="Salvando…" submitting={submitting} />
        <button type="button" className="button button--text" onClick={onCancel}>Voltar ao login</button>
      </form>
    </AuthCard>
  )
}
