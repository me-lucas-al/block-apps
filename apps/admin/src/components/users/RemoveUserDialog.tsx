import { useFormSubmission } from '../../hooks/useFormSubmission'
import type { AdminUser } from '../../ports/userTypes'
import { ErrorNotice } from '../feedback/ErrorNotice'
import { ModalDialog } from '../feedback/ModalDialog'

type RemoveUserDialogProps = {
  user: AdminUser
  onConfirmRemoval: (user: AdminUser) => Promise<void>
  onDismiss: () => void
}

export function RemoveUserDialog({ user, onConfirmRemoval, onDismiss }: RemoveUserDialogProps) {
  const { submitting, error, submitForm } = useFormSubmission(() => onConfirmRemoval(user))

  return (
    <ModalDialog title="Excluir este usuário?" locked={submitting} onDismiss={onDismiss}>
      <form className="stack" onSubmit={submitForm}>
        <p>
          A conta <strong>{user.email}</strong> será apagada com as regras e os aparelhos dela, e os
          bloqueios serão liberados. Não dá para desfazer.
        </p>
        <ErrorNotice message={error} />
        <div className="dialog__actions">
          <button type="button" className="button button--quiet" autoFocus disabled={submitting} onClick={onDismiss}>Manter usuário</button>
          <button type="submit" className="button button--danger" disabled={submitting} aria-busy={submitting}>
            {submitting ? 'Excluindo…' : 'Excluir usuário'}
          </button>
        </div>
      </form>
    </ModalDialog>
  )
}
