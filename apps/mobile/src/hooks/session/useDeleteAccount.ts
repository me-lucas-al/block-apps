import { ACCOUNT_DELETION_CONFIRMATION, describeAccountDeletionFailure } from '@block-apps/api'
import { useState } from 'react'
import { Alert } from 'react-native'
import { deleteAccountAndReleaseRules } from '../../account/deleteAccountAndReleaseRules'
import { useServices } from '../../services/ServicesContext'

const RELEASE_PENDING_NOTICE =
  'Os bloqueios deste aparelho serão liberados na próxima sincronização. Mantenha o aparelho conectado à internet.'

export function useDeleteAccount() {
  const { accountGateway, rulesSync } = useServices()
  const [deleting, setDeleting] = useState(false)

  async function deleteConfirmedAccount(): Promise<void> {
    setDeleting(true)
    try {
      const outcome = await deleteAccountAndReleaseRules(accountGateway, () => rulesSync.sync())
      if (outcome === 'pending') Alert.alert('Conta excluída', RELEASE_PENDING_NOTICE)
    } catch (failure) {
      Alert.alert('Excluir conta', describeAccountDeletionFailure(failure))
      setDeleting(false)
    }
  }

  function askToDeleteAccount(): void {
    Alert.alert('Excluir sua conta?', ACCOUNT_DELETION_CONFIRMATION, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir conta',
        style: 'destructive',
        onPress: () => void deleteConfirmedAccount(),
      },
    ])
  }

  return { deleting, askToDeleteAccount }
}
