import { useDeleteAccount, type AccountDeletionStep } from '../../hooks/useDeleteAccount'

const LABEL_BY_STEP: Record<AccountDeletionStep, string> = {
  idle: 'Excluir conta',
  deleting: 'Excluindo…',
  deleted: 'Conta excluída. Liberando os bloqueios…',
}

export function DeleteAccountButton() {
  const { step, deleteAccountAfterConfirmation } = useDeleteAccount()
  return (
    <button
      type="button"
      className="secondary"
      disabled={step !== 'idle'}
      onClick={() => void deleteAccountAfterConfirmation()}
    >
      {LABEL_BY_STEP[step]}
    </button>
  )
}
