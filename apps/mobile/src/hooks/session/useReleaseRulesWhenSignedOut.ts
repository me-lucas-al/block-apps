import { useEffect } from 'react'
import { AppState } from 'react-native'
import { useServices } from '../../services/ServicesContext'

export function useReleaseRulesWhenSignedOut(
  signedInEmail: string | null,
  sessionLoading: boolean,
): void {
  const { rulesSync } = useServices()

  useEffect(() => {
    if (sessionLoading || signedInEmail) return
    const releaseRulesOfDeletedAccount = () => void rulesSync.sync().catch(() => undefined)
    releaseRulesOfDeletedAccount()
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') releaseRulesOfDeletedAccount()
    })
    return () => subscription.remove()
  }, [rulesSync, signedInEmail, sessionLoading])
}
