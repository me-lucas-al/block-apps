import type { BlockGroup, BlockRule } from '@block-apps/core'
import { HomeFooter } from '../../components/home/HomeFooter'
import { HomeHeader } from '../../components/home/HomeHeader'
import { StatusHeroBlock } from '../../components/home/StatusHeroBlock'
import { BrowserProtectionsCard } from '../../components/protection/browser/BrowserProtectionsCard'
import { ProtectionStatus } from '../../components/protection/ProtectionStatus'
import { BlockRuleItem } from '../../components/rules/list/BlockRuleItem'
import { RuleList } from '../../components/rules/list/RuleList'
import type { InstalledApp } from '../../../modules/app-blocker'
import type { BlockRulesState } from '../../hooks/rules/useBlockRules'

type HomeTabContentProps = {
  blockRules: BlockRulesState
  groups: readonly BlockGroup[]
  apps: readonly InstalledApp[]
  syncFailure: string | null
  labelForRule: (rule: BlockRule) => string
  onOpenRuleDetail: (ruleId: string) => void
  onOpenNewRule: () => void
}

export function HomeTabContent(props: HomeTabContentProps) {
  const { blockRules, groups, apps, syncFailure, labelForRule, onOpenRuleDetail, onOpenNewRule } = props
  const { rules, pendingChanges, hasLoadedRules, create } = blockRules
  const userRules = rules.filter((rule) => rule.targetType !== 'protection')

  return (
    <>
      <RuleList
        ruleList={blockRules}
        rules={userRules}
        syncFailure={syncFailure}
        emptyTitle="Nenhum app ou palavra bloqueada ainda"
        emptyHint="Toque em “Bloquear app ou palavra” para começar."
        sectionTitle="Bloqueios ativos"
        itemGap={0}
        header={<HomeHeader />}
        cards={
          <>
            <StatusHeroBlock rules={rules} groups={groups} labelForRule={labelForRule} />
            <ProtectionStatus />
            {hasLoadedRules && (
              <BrowserProtectionsCard
                rules={rules}
                pendingChanges={pendingChanges}
                onCreate={(rule) => void create(rule).catch(() => undefined)}
                onRemove={(ruleId) => void blockRules.requestRemoval(ruleId)}
                onCancel={(ruleId) => void blockRules.cancelChange(ruleId)}
              />
            )}
          </>
        }
        renderRule={(rule, index) => (
          <BlockRuleItem
            rule={rule}
            label={labelForRule(rule)}
            iconUri={
              rule.targetType === 'app'
                ? apps.find((app) => app.packageName === rule.target)?.iconUri
                : undefined
            }
            pendingChange={pendingChanges.find((change) => change.ruleId === rule.id)}
            showDivider={index < userRules.length - 1}
            onOpenDetail={onOpenRuleDetail}
          />
        )}
      />
      <HomeFooter addLabel="Bloquear app ou palavra" onAdd={onOpenNewRule} hideTopBorder />
    </>
  )
}
