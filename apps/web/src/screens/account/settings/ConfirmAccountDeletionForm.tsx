import { ACCOUNT_DELETION_CONFIRMATION } from '@block-apps/api'
import { useState } from 'react'
import { describeDeletionFailure } from '../../../account/deletion/describeDeletionFailure'
import { FormErrorMessage } from '../../../components/forms/FormErrorMessage'
import { FormHeading } from '../../../components/forms/FormHeading'
import { TextField } from '../../../components/forms/TextField'
import { useAccountDeletion } from '../../../hooks/session/useAccountDeletion'
import { useFormSubmission } from '../../../hooks/useFormSubmission'

type ConfirmAccountDeletionFormProps = {
  readonly email: string
  readonly onSessionEnded: (notice: string) => void
  readonly onCancel: () => void
}

export function ConfirmAccountDeletionForm(props: ConfirmAccountDeletionFormProps) {
  const deleteAccount = useAccountDeletion(props.onSessionEnded)
  const [typedEmail, setTypedEmail] = useState('')
  const { submitting, errorMessage, submitWith } = useFormSubmission(describeDeletionFailure)

  const cancelUnlessSubmitting = () => {
    if (!submitting) props.onCancel()
  }

  return (
    <form className="access-form account-form" onSubmit={submitWith(() => deleteAccount(typedEmail))}>
      <FormHeading title="Confirme a exclusão" headingTag="h3" />
      <p>{ACCOUNT_DELETION_CONFIRMATION}</p>
      <p className="account-email">
        Conta: <strong>{props.email}</strong>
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
      <div className="account-actions">
        <button type="submit" className="button button-danger" aria-disabled={submitting}>
          {submitting ? 'Excluindo…' : 'Excluir conta agora'}
        </button>
        <button
          type="button"
          className="button button-quiet"
          aria-disabled={submitting}
          onClick={cancelUnlessSubmitting}
        >
          Cancelar
        </button>
      </div>
    </form>
  )
}
