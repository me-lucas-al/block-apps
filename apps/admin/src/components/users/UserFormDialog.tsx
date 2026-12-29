import { useState } from 'react'
import { useFormSubmission } from '../../hooks/useFormSubmission'
import type { UserFormState } from '../../users/userForm'
import { ErrorNotice } from '../feedback/ErrorNotice'
import { ModalDialog } from '../feedback/ModalDialog'
import { SubmitButton } from '../forms/SubmitButton'
import { UserFormFields } from './UserFormFields'

type UserFormDialogProps = {
  mode: 'create' | 'edit'
  initial: UserFormState
  onSave: (form: UserFormState) => Promise<void>
  onDismiss: () => void
}

export function UserFormDialog({ mode, initial, onSave, onDismiss }: UserFormDialogProps) {
  const [form, setForm] = useState(initial)
  const { submitting, error, submitForm } = useFormSubmission(() => onSave(form))
  const isNewUser = mode === 'create'

  return (
    <ModalDialog title={isNewUser ? 'Novo usuário' : 'Editar usuário'} locked={submitting} onDismiss={onDismiss}>
      <form className="stack" onSubmit={submitForm}>
        {isNewUser && (
          <p className="muted">A pessoa recebe um convite por e-mail com uma senha temporária.</p>
        )}
        <UserFormFields mode={mode} form={form} onFormChange={setForm} />
        <ErrorNotice message={error} />
        <div className="dialog__actions">
          <SubmitButton
            label={isNewUser ? 'Enviar convite' : 'Salvar alterações'}
            submittingLabel={isNewUser ? 'Enviando…' : 'Salvando…'}
            submitting={submitting}
          />
          <button type="button" className="button button--quiet" disabled={submitting} onClick={onDismiss}>Cancelar</button>
        </div>
      </form>
    </ModalDialog>
  )
}
