import { useDeleteAccount } from '../../hooks/useDeleteAccount'

export function DeleteAccountButton() {
  const { deleting, deleteAccountAfterConfirmation } = useDeleteAccount()
  return (
    <button
      type="button"
      className="secondary"
      disabled={deleting}
      onClick={() => void deleteAccountAfterConfirmation()}
    >
      {deleting ? 'Excluindo…' : 'Excluir conta'}
    </button>
  )
}
