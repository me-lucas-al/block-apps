import { ACCOUNT_DELETION_CONFIRMATION } from '@block-apps/api'
import { useState } from 'react'
import { describeDeletionFailure } from '../../../account/deletion/describeDeletionFailure'
import { ModalDialog } from '../../../components/feedback/ModalDialog'
import { FormErrorMessage } from '../../../components/forms/FormErrorMessage'
import { SubmitButton } from '../../../components/forms/SubmitButton'
import { TextField } from '../../../components/forms/fields/TextField'
import { useAccountDeletion } from '../../../hooks/session/useAccountDeletion'
import { useFormSubmission } from '../../../hooks/useFormSubmission'

type DeleteAccountDialogProps = {
  readonly email: string
  readonly onSessionLost: (notice: string) => void
  readonly onDismiss: () => void
}

export function DeleteAccountDialog({ email, onSessionLost, onDismiss }: DeleteAccountDialogProps) {
  const deleteAccount = useAccountDeletion(onSessionLost)
  const [typedEmail, setTypedEmail] = useState('')
  const { submitting, errorMessage, submitWith } = useFormSubmission(describeDeletionFailure)

  const dismissUnlessSubmitting = () => {
    if (!submitting) onDismiss()
  }

  return (
    <ModalDialog title="Excluir sua conta?" locked={submitting} onDismiss={onDismiss}>
      <form className="stack" onSubmit={submitWith(() => deleteAccount(typedEmail))}>
        <p>{ACCOUNT_DELETION_CONFIRMATION}</p>
        <p>
          Conta: <strong>{email}</strong>
        </p>
        <TextField
          label="Digite o e-mail da conta para confirmar"
          type="email"
          required
          autoComplete="off"
          value={typedEmail}
          onTextChange={setTypedEmail}
        />
        <FormErrorMessage errorMessage={errorMessage} />
        <div className="dialog__actions">
          <button
            type="button"
            className="button button--quiet"
            aria-disabled={submitting}
            onClick={dismissUnlessSubmitting}
          >
            Manter conta
          </button>
          <SubmitButton
            label="Excluir conta agora"
            submittingLabel="Excluindo…"
            submitting={submitting}
            destructive
          />
        </div>
      </form>
    </ModalDialog>
  )
}
