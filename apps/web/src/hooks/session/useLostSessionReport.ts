import { useCallback } from 'react'
import { useServices } from '../../services/ServicesContext'

export function useLostSessionReport(onSessionLost: (notice: string) => void) {
  const { endLostSession } = useServices()

  return useCallback(
    async (failure: unknown, specificNotice?: string): Promise<void> => {
      const expiredNotice = await endLostSession.endLostSession(failure)
      if (expiredNotice) onSessionLost(specificNotice ?? expiredNotice)
    },
    [endLostSession, onSessionLost],
  )
}
