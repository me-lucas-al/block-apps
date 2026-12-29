import { ACCOUNT_DELETION_CONFIRMATION, describeAccountDeletionFailure } from '@block-apps/api'
import { useState } from 'react'
import { useServices } from '../services/ServicesContext'

export function useDeleteAccount() {
  const { accountGateway, background } = useServices()
  const [deleting, setDeleting] = useState(false)

  async function deleteAccountAfterConfirmation(): Promise<void> {
    if (!window.confirm(`Excluir sua conta? ${ACCOUNT_DELETION_CONFIRMATION}`)) return
    setDeleting(true)
    try {
      await accountGateway.deleteOwnAccount()
      background.notifyRulesChanged()
    } catch (failure) {
      window.alert(describeAccountDeletionFailure(failure))
    } finally {
      setDeleting(false)
    }
  }

  return { deleting, deleteAccountAfterConfirmation }
}
