import { useState } from 'react'
import { BlockGroupsSection } from '../../../components/rules/groups/BlockGroupsSection'
import { NewRuleDialog } from '../../../components/rules/form/NewRuleDialog'
import { RuleList } from '../../../components/rules/list/RuleList'
import { ProtectionSection } from '../../../components/rules/protections/ProtectionSection'
import { useOutdatedRulesReload } from '../../../hooks/rules/useOutdatedRulesReload'
import { useRuleChanges } from '../../../hooks/rules/useRuleChanges'
import type { ChangeRulesThenReload } from '../../../hooks/rules/useRules'
import { useCurrentTime } from '../../../hooks/useCurrentTime'
import { useFocusReturn } from '../../../hooks/interaction/useFocusReturn'
import { useLostFocusRecovery } from '../../../hooks/interaction/useLostFocusRecovery'
import type { RulesOverview } from '../../../rules/overview/LoadRulesOverviewUseCase'
import { RulesNoticeBar } from './RulesNoticeBar'

type LoadedRulesProps = {
  readonly overview: RulesOverview
  readonly reloadRules: () => Promise<void>
  readonly changeRulesThenReload: ChangeRulesThenReload
}

export function LoadedRules({ overview, reloadRules, changeRulesThenReload }: LoadedRulesProps) {
  const [creatingRule, setCreatingRule] = useState(false)
  const newRuleButtonRef = useFocusReturn<HTMLButtonElement>(creatingRule)
  const ruleChanges = useRuleChanges(changeRulesThenReload)
  const lastTick = useCurrentTime()
  const now = overview.loadedAt > lastTick ? overview.loadedAt : lastTick
  useOutdatedRulesReload(overview.pendingChanges, lastTick, reloadRules)
  useLostFocusRecovery(ruleChanges.notice, newRuleButtonRef)

  const openNewRuleDialog = () => {
    ruleChanges.dismissNotice()
    setCreatingRule(true)
  }

  return (
    <>
      <button
        ref={newRuleButtonRef}
        type="button"
        className="button rules-screen__new-rule"
        onClick={openNewRuleDialog}
      >
        Nova regra
      </button>
      {creatingRule && (
        <NewRuleDialog onCreateRule={ruleChanges.createRule} onClose={() => setCreatingRule(false)} />
      )}
      <BlockGroupsSection />
      <RuleList overview={overview} now={now} ruleChanges={ruleChanges} />
      <ProtectionSection overview={overview} now={now} ruleChanges={ruleChanges} />
      <RulesNoticeBar notice={ruleChanges.notice} onDismiss={ruleChanges.dismissNotice} />
    </>
  )
}
