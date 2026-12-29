import { ACCOUNT_DELETION_CONFIRMATION, describeAccountDeletionFailure } from '@block-apps/api'
import { useState } from 'react'
import { useServices } from '../services/ServicesContext'

export type AccountDeletionStep = 'idle' | 'deleting' | 'deleted'

export function useDeleteAccount() {
  const { accountGateway, background } = useServices()
  const [step, setStep] = useState<AccountDeletionStep>('idle')

  async function deleteAccountAfterConfirmation(): Promise<void> {
    if (!window.confirm(`Excluir sua conta? ${ACCOUNT_DELETION_CONFIRMATION}`)) return
    setStep('deleting')
    try {
      await accountGateway.deleteOwnAccount()
      setStep('deleted')
      background.notifyRulesChanged()
    } catch (failure) {
      setStep('idle')
      window.alert(describeAccountDeletionFailure(failure))
    }
  }

  return { step, deleteAccountAfterConfirmation }
}
