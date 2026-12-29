import type { BlockRule } from '@block-apps/core'
import { HomeFooter } from '../../components/home/HomeFooter'
import { HomeHeader } from '../../components/home/HomeHeader'
import { ProtectionStatus } from '../../components/protection/ProtectionStatus'
import { StrictModeCard } from '../../components/protection/strict-mode/StrictModeCard'
import { GroupRuleItem } from '../../components/rules/list/GroupRuleItem'
import { RuleList } from '../../components/rules/list/RuleList'
import { Notice } from '../../components/ui/Notice'
import { useHomeNavigation } from '../../hooks/navigation/useHomeNavigation'
import { useBlockRules } from '../../hooks/rules/useBlockRules'
import { useGroupAppChoices } from '../../hooks/rules/useGroupAppChoices'
import type { GroupSelectionPort } from '../../ports/groupselection/GroupSelectionPort'
import { describeSelectionLimitWarning } from '../../rules/describeSelectionLimitWarning'
import { AccountScreen } from '../account/AccountScreen'
import { AddGroupRuleScreen } from '../AddGroupRuleScreen'

type GroupHomeScreenProps = {
  email: string
  syncFailure: string | null
  groupSelection: GroupSelectionPort
}

export function GroupHomeScreen({ email, syncFailure, groupSelection }: GroupHomeScreenProps) {
  const blockRules = useBlockRules()
  const choices = useGroupAppChoices({
    groupSelection,
    ruleIds: blockRules.rules.map((rule) => rule.id),
    appliedVersion: blockRules.appliedVersion,
    holdSelectionRemovalUntilCooldownEnds: blockRules.holdSelectionRemovalUntilCooldownEnds,
  })
  const { openView, openNewRule, openAccount, returnToRules } = useHomeNavigation()

  if (openView === 'newRule') {
    return (
      <AddGroupRuleScreen
        groupSelection={groupSelection}
        onSubmit={blockRules.create}
        onCancel={returnToRules}
      />
    )
  }
  if (openView === 'account') return <AccountScreen email={email} onBack={returnToRules} />

  const renderGroupRule = (rule: BlockRule) => (
    <GroupRuleItem
      rule={rule}
      appsChosen={choices.hasChosenApps(rule.id)}
      selectionUnreadable={choices.isSelectionUnreadable(rule.id)}
      overAppLimit={choices.isOverAppLimit(rule.id)}
      alwaysBlockedForLackOfSlots={choices.isBlockedForLackOfSlots(rule.id)}
      pendingChange={blockRules.pendingChanges.find((change) => change.ruleId === rule.id)}
      onChooseApps={(chosenRule) => void choices.chooseAppsOfRule(chosenRule)}
      onRemove={(ruleId) => void blockRules.requestRemoval(ruleId)}
      onCancel={(ruleId) => void blockRules.cancelChange(ruleId)}
    />
  )
  const limitWarning = choices.isTotalOverLimit ? describeSelectionLimitWarning('allGroups') : null

  return (
    <>
      <RuleList
        ruleList={blockRules}
        rules={blockRules.rules}
        syncFailure={syncFailure}
        emptyTitle="Nenhum grupo de apps ainda"
        emptyHint="Toque em “Bloquear um grupo de apps” para começar."
        header={<HomeHeader onOpenAccount={openAccount} />}
        cards={
          <>
            <ProtectionStatus />
            <StrictModeCard />
            <Notice message={choices.notice} />
            <Notice tone="danger" message={limitWarning} />
          </>
        }
        renderRule={renderGroupRule}
      />
      <HomeFooter addLabel="Bloquear um grupo de apps" onAdd={openNewRule} />
    </>
  )
}
