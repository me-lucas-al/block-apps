import { useCallback, useEffect, useRef, useState } from 'react'
import { describeRuleFailure } from '../../rules/failures/describeRuleFailure'
import { showsOutdatedRules } from '../../rules/failures/showsOutdatedRules'
import type { RulesOverview } from '../../rules/overview/LoadRulesOverviewUseCase'
import { useServices } from '../../services/ServicesContext'

export type ChangeRulesThenReload = <Outcome>(change: () => Promise<Outcome>) => Promise<Outcome>

export function useRules(onSessionLost: (notice: string) => void) {
  const { loadRulesOverview, endLostSession } = useServices()
  const [overview, setOverview] = useState<RulesOverview | null>(null)
  const [loadFailureMessage, setLoadFailureMessage] = useState<string | null>(null)
  const latestLoadNumber = useRef(0)

  const reportLostSession = useCallback(
    async (failure: unknown) => {
      const notice = await endLostSession.endLostSession(failure)
      if (notice) onSessionLost(notice)
    },
    [endLostSession, onSessionLost],
  )

  const reloadRules = useCallback(async () => {
    latestLoadNumber.current += 1
    const loadNumber = latestLoadNumber.current
    try {
      const loadedOverview = await loadRulesOverview.loadRulesOverview()
      if (loadNumber !== latestLoadNumber.current) return
      setOverview(loadedOverview)
      setLoadFailureMessage(null)
    } catch (failure) {
      await reportLostSession(failure)
      if (loadNumber === latestLoadNumber.current) setLoadFailureMessage(describeRuleFailure(failure))
    }
  }, [loadRulesOverview, reportLostSession])

  const changeRulesThenReload: ChangeRulesThenReload = async (change) => {
    try {
      const outcome = await change()
      await reloadRules()
      return outcome
    } catch (failure) {
      await reportLostSession(failure)
      if (showsOutdatedRules(failure)) await reloadRules()
      throw failure
    }
  }

  useEffect(() => {
    void reloadRules()
  }, [reloadRules])

  return { overview, loadFailureMessage, reloadRules, changeRulesThenReload }
}
