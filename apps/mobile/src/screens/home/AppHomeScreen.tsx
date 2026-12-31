import type { BlockRule } from '@block-apps/core'
import { BlockGroupsCard } from '../../components/groups/BlockGroupsCard'
import { HomeFooter } from '../../components/home/HomeFooter'
import { HomeHeader } from '../../components/home/HomeHeader'
import { BrowserProtectionsCard } from '../../components/protection/browser/BrowserProtectionsCard'
import { ProtectionStatus } from '../../components/protection/ProtectionStatus'
import { BlockRuleItem } from '../../components/rules/list/BlockRuleItem'
import { RuleList } from '../../components/rules/list/RuleList'
import { useInstalledApps } from '../../hooks/device/useInstalledApps'
import { useBlockGroups } from '../../hooks/groups/useBlockGroups'
import { useHomeNavigation } from '../../hooks/navigation/useHomeNavigation'
import { useProfilePhoto } from '../../hooks/profile/useProfilePhoto'
import { useAppCatalog } from '../../hooks/rules/useAppCatalog'
import { useBlockRules } from '../../hooks/rules/useBlockRules'
import { describeRuleTarget } from '../../rules/describeRuleTarget'
import { AccountScreen } from '../account/AccountScreen'
import { AddGroupScreen } from '../AddGroupScreen'
import { AddRuleScreen } from '../AddRuleScreen'

type AppHomeScreenProps = {
  email: string
  syncFailure: string | null
}

export function AppHomeScreen({ email, syncFailure }: AppHomeScreenProps) {
  const blockRules = useBlockRules()
  const blockGroups = useBlockGroups()
  const { photoUrl } = useProfilePhoto()
  const { rules, pendingChanges, hasLoadedRules, create } = blockRules
  const apps = useInstalledApps()
  const { labelFor } = useAppCatalog(apps)
  const { openView, openNewRule, openNewGroup, openAccount, returnToRules } = useHomeNavigation()
  const removalActions = {
    onRemove: (ruleId: string) => void blockRules.requestRemoval(ruleId),
    onCancel: (ruleId: string) => void blockRules.cancelChange(ruleId),
  }

  if (openView === 'newRule') {
    return <AddRuleScreen installedApps={apps} onSubmit={create} onCancel={returnToRules} />
  }
  if (openView === 'newGroup') {
    return <AddGroupScreen installedApps={apps} onSubmit={blockGroups.createGroup} onCancel={returnToRules} />
  }
  if (openView === 'account') return <AccountScreen email={email} onBack={returnToRules} />

  const renderRule = (rule: BlockRule) => (
    <BlockRuleItem
      rule={rule}
      label={describeRuleTarget(rule, labelFor)}
      pendingChange={pendingChanges.find((change) => change.ruleId === rule.id)}
      {...removalActions}
    />
  )

  return (
    <>
      <RuleList
        ruleList={blockRules}
        rules={rules.filter((rule) => rule.targetType !== 'protection')}
        syncFailure={syncFailure}
        emptyTitle="Nenhum app ou palavra bloqueada ainda"
        emptyHint="Toque em “Bloquear app ou palavra” para começar."
        header={<HomeHeader photoUrl={photoUrl} onOpenAccount={openAccount} />}
        cards={
          <>
            <ProtectionStatus />
            <BlockGroupsCard
              groups={blockGroups.groups}
              error={blockGroups.error}
              busyGroupId={blockGroups.busyGroupId}
              onAddGroup={openNewGroup}
              onToggleGroup={(group) => void blockGroups.toggleGroup(group)}
              onDeleteGroup={(groupId) => void blockGroups.deleteGroup(groupId)}
            />
            {hasLoadedRules && (
              <BrowserProtectionsCard
                rules={rules}
                pendingChanges={pendingChanges}
                onCreate={(rule) => void create(rule).catch(() => undefined)}
                {...removalActions}
              />
            )}
          </>
        }
        renderRule={renderRule}
      />
      <HomeFooter addLabel="Bloquear app ou palavra" onAdd={openNewRule} />
    </>
  )
}
