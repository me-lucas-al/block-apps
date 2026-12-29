import { describeDeletionFailure } from '../../account/deletion/describeDeletionFailure'
import { useServices } from '../../services/ServicesContext'
import { useLostSessionReport } from './useLostSessionReport'

export function useAccountDeletion(onSessionLost: (notice: string) => void) {
  const { deleteOwnAccount, leaveDeletedAccount, reloadSession } = useServices()
  const reportLostSession = useLostSessionReport(onSessionLost)

  return async function deleteAccount(typedEmail: string): Promise<void> {
    await reloadSession()
    try {
      await deleteOwnAccount.deleteOwnAccount(typedEmail)
    } catch (failure) {
      await reportLostSession(failure, describeDeletionFailure(failure))
      throw failure
    }
    await leaveDeletedAccount.leaveDeletedAccount()
  }
}
