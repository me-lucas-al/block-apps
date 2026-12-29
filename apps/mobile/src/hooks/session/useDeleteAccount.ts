import { ACCOUNT_DELETION_CONFIRMATION, describeAccountDeletionFailure } from '@block-apps/api'
import { useState } from 'react'
import { Alert } from 'react-native'
import { useServices } from '../../services/ServicesContext'

export function useDeleteAccount() {
  const { accountGateway, rulesSync } = useServices()
  const [deleting, setDeleting] = useState(false)

  async function deleteAccountAndReleaseRules(): Promise<void> {
    setDeleting(true)
    try {
      await accountGateway.deleteOwnAccount()
      await rulesSync.sync()
    } catch (failure) {
      Alert.alert('Excluir conta', describeAccountDeletionFailure(failure))
    } finally {
      setDeleting(false)
    }
  }

  function askToDeleteAccount(): void {
    Alert.alert('Excluir sua conta?', ACCOUNT_DELETION_CONFIRMATION, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir conta',
        style: 'destructive',
        onPress: () => void deleteAccountAndReleaseRules(),
      },
    ])
  }

  return { deleting, askToDeleteAccount }
}
