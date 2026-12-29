import { describeDeletionFailure } from '../../account/deletion/describeDeletionFailure'
import { useServices } from '../../services/ServicesContext'
import { useSessionEndCheck } from './useSessionEndCheck'

export function useAccountDeletion(onSessionEnded: (notice: string) => void) {
  const { deleteOwnAccount, leaveDeletedAccount, reloadSession } = useServices()
  const checkSessionEnd = useSessionEndCheck(onSessionEnded)

  return async function deleteAccount(typedEmail: string): Promise<void> {
    await reloadSession()
    try {
      await deleteOwnAccount.deleteOwnAccount(typedEmail)
    } catch (failure) {
      await checkSessionEnd(describeDeletionFailure(failure))
      throw failure
    }
    await leaveDeletedAccount.leaveDeletedAccount()
  }
}
