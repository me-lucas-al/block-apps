import { describeApiFailure } from '@block-apps/api'
import { type FormEvent, useState } from 'react'
import { FormErrorMessage } from '../../../../components/forms/FormErrorMessage'
import { SubmitButton } from '../../../../components/forms/SubmitButton'
import { TextField } from '../../../../components/forms/fields/TextField'

type ChangeRuleProtectionPasswordFormProps = {
  readonly onChangePassword: (currentPassword: string, newPassword: string) => Promise<void>
  readonly onCancel: () => void
}

export function ChangeRuleProtectionPasswordForm({
  onChangePassword,
  onCancel,
}: ChangeRuleProtectionPasswordFormProps) {
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (submitting) return
    if (newPassword.length < 4) return setErrorMessage('A nova senha precisa ter pelo menos 4 caracteres.')
    if (newPassword !== confirmPassword) return setErrorMessage('As senhas digitadas não coincidem.')
    setErrorMessage(null)
    setSubmitting(true)
    try {
      await onChangePassword(currentPassword, newPassword)
    } catch (failure) {
      setErrorMessage(describeApiFailure(failure))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="stack" onSubmit={(event) => void handleSubmit(event)}>
      <TextField label="Senha atual" type="password" required value={currentPassword} onTextChange={setCurrentPassword} />
      <TextField label="Nova senha" type="password" required minLength={4} value={newPassword} onTextChange={setNewPassword} />
      <TextField label="Confirmar nova senha" type="password" required minLength={4} value={confirmPassword} onTextChange={setConfirmPassword} />
      <FormErrorMessage errorMessage={errorMessage} />
      <div className="row">
        <button type="button" className="button button--quiet" disabled={submitting} onClick={onCancel}>
          Cancelar
        </button>
        <SubmitButton label="Salvar nova senha" submittingLabel="Salvando…" submitting={submitting} />
      </div>
    </form>
  )
}
