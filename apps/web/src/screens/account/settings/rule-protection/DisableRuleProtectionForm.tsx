import { describeApiFailure } from '@block-apps/api'
import { type FormEvent, useState } from 'react'
import { FormErrorMessage } from '../../../../components/forms/FormErrorMessage'
import { SubmitButton } from '../../../../components/forms/SubmitButton'
import { TextField } from '../../../../components/forms/fields/TextField'

type DisableRuleProtectionFormProps = {
  readonly onDisable: (password: string) => Promise<void>
  readonly onCancel: () => void
}

export function DisableRuleProtectionForm({ onDisable, onCancel }: DisableRuleProtectionFormProps) {
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (submitting) return
    setErrorMessage(null)
    setSubmitting(true)
    try {
      await onDisable(password)
    } catch (failure) {
      setErrorMessage(describeApiFailure(failure))
      setSubmitting(false)
    }
  }

  return (
    <form className="stack" onSubmit={(event) => void handleSubmit(event)}>
      <TextField
        label="Digite a senha de proteção para desativar"
        type="password"
        required
        value={password}
        onTextChange={setPassword}
      />
      <FormErrorMessage errorMessage={errorMessage} />
      <div className="row">
        <button type="button" className="button button--quiet" disabled={submitting} onClick={onCancel}>
          Cancelar
        </button>
        <SubmitButton
          label="Desativar proteção"
          submittingLabel="Desativando…"
          submitting={submitting}
          destructive
        />
      </div>
    </form>
  )
}
