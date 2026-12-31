import { useCallback, useEffect, useRef, useState } from 'react'
import { describeRuleFailure } from '../../rules/failures/describeRuleFailure'
import { showsOutdatedRules } from '../../rules/failures/showsOutdatedRules'
import type { RulesOverview } from '../../rules/overview/LoadRulesOverviewUseCase'
import { useServices } from '../../services/ServicesContext'
import { useLostSessionReport } from '../session/useLostSessionReport'

export type ChangeRulesThenReload = <Outcome>(change: () => Promise<Outcome>) => Promise<Outcome>

export function useRules(onSessionLost: (notice: string) => void) {
  const { loadRulesOverview, ruleProtection } = useServices()
  const reportLostSession = useLostSessionReport(onSessionLost)
  const [overview, setOverview] = useState<RulesOverview | null>(null)
  const [loadFailureMessage, setLoadFailureMessage] = useState<string | null>(null)
  const latestLoadNumber = useRef(0)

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
      const outcome = await ruleProtection.runProtected(change)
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
