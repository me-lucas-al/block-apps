import { useCallback } from 'react'
import { useServices } from '../../services/ServicesContext'

export function useSessionEndCheck(onSessionEnded: (notice: string) => void) {
  const { userSession, reloadSession } = useServices()

  return useCallback(
    async (notice: string): Promise<void> => {
      await reloadSession()
      if (!(await userSession.currentIdToken())) onSessionEnded(notice)
    },
    [userSession, reloadSession, onSessionEnded],
  )
}
