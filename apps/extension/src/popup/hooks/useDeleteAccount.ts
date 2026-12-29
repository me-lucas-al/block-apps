import { describeAccountDeletionFailure } from '@block-apps/api'
import { useState } from 'react'
import { useServices } from '../services/ServicesContext'

export type AccountDeletionStep = 'idle' | 'confirming' | 'deleting' | 'deleted'

export function useDeleteAccount() {
  const { accountGateway, background } = useServices()
  const [step, setStep] = useState<AccountDeletionStep>('idle')
  const [error, setError] = useState<string | null>(null)

  const askForConfirmation = () => {
    setError(null)
    setStep('confirming')
  }

  const keepAccount = () => setStep('idle')

  const deleteAccount = async (): Promise<void> => {
    setStep('deleting')
    try {
      await accountGateway.deleteOwnAccount()
      setStep('deleted')
      background.notifyRulesChanged()
    } catch (failure) {
      setStep('idle')
      setError(describeAccountDeletionFailure(failure))
    }
  }

  return { step, error, askForConfirmation, keepAccount, deleteAccount }
}
