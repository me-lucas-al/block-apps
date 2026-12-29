import type { BlockRule } from '@block-apps/core'
import { HomeFooter } from '../../components/home/HomeFooter'
import { HomeHeader } from '../../components/home/HomeHeader'
import { BrowserProtectionsCard } from '../../components/protection/browser/BrowserProtectionsCard'
import { ProtectionStatus } from '../../components/protection/ProtectionStatus'
import { BlockRuleItem } from '../../components/rules/list/BlockRuleItem'
import { RuleList } from '../../components/rules/list/RuleList'
import { useInstalledApps } from '../../hooks/device/useInstalledApps'
import { useHomeNavigation } from '../../hooks/navigation/useHomeNavigation'
import { useAppCatalog } from '../../hooks/rules/useAppCatalog'
import { useBlockRules } from '../../hooks/rules/useBlockRules'
import { describeRuleTarget } from '../../rules/describeRuleTarget'
import { AccountScreen } from '../account/AccountScreen'
import { AddRuleScreen } from '../AddRuleScreen'

type AppHomeScreenProps = {
  email: string
  syncFailure: string | null
}

export function AppHomeScreen({ email, syncFailure }: AppHomeScreenProps) {
  const blockRules = useBlockRules()
  const { rules, pendingChanges, hasLoadedRules, create } = blockRules
  const apps = useInstalledApps()
  const { labelFor } = useAppCatalog(apps)
  const { openView, openNewRule, openAccount, returnToRules } = useHomeNavigation()
  const removalActions = {
    onRemove: (ruleId: string) => void blockRules.requestRemoval(ruleId),
    onCancel: (ruleId: string) => void blockRules.cancelChange(ruleId),
  }

  if (openView === 'newRule') {
    return <AddRuleScreen installedApps={apps} onSubmit={create} onCancel={returnToRules} />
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
        header={<HomeHeader onOpenAccount={openAccount} />}
        cards={
          <>
            <ProtectionStatus />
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
