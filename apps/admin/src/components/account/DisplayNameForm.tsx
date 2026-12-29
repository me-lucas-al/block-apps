import { useState } from 'react'
import { useFormSubmission } from '../../hooks/useFormSubmission'
import { useServices } from '../../services/ServicesContext'
import { ErrorNotice } from '../feedback/ErrorNotice'
import { SubmitButton } from '../forms/SubmitButton'
import { TextField } from '../forms/TextField'

type DisplayNameFormProps = {
  readonly initialName: string
  readonly onSaved: () => Promise<void>
}

export function DisplayNameForm({ initialName, onSaved }: DisplayNameFormProps) {
  const { profile: profileGateway } = useServices()
  const [displayName, setDisplayName] = useState(initialName)
  const [saved, setSaved] = useState(false)
  const { submitting, error, submitForm } = useFormSubmission(async () => {
    setSaved(false)
    await profileGateway.updateMyDisplayName(displayName.trim() || null)
    await onSaved()
    setSaved(true)
  })

  return (
    <form className="card stack" onSubmit={submitForm}>
      <h2>Seu nome</h2>
      <TextField label="Nome" autoComplete="name" maxLength={80} value={displayName} onTextChange={setDisplayName} />
      <ErrorNotice message={error} />
      {saved && <p className="notice notice--success" role="status">Nome salvo.</p>}
      <SubmitButton label="Salvar nome" submittingLabel="Salvando…" submitting={submitting} />
    </form>
  )
}
