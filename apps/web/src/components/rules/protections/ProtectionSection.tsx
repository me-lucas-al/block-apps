import { BROWSER_PROTECTION_TARGETS } from '@block-apps/core'
import type { RuleChanges } from '../../../hooks/rules/useRuleChanges'
import type { RulesOverview } from '../../../rules/overview/LoadRulesOverviewUseCase'
import { readProtectionOverview } from '../../../rules/overview/readProtectionOverview'
import { RuleGroupSection } from '../list/RuleGroupSection'
import { ProtectionRow } from './ProtectionRow'

type ProtectionSectionProps = {
  readonly overview: RulesOverview
  readonly now: Date
  readonly ruleChanges: RuleChanges
}

export function ProtectionSection({ overview, now, ruleChanges }: ProtectionSectionProps) {
  return (
    <RuleGroupSection
      title="Proteções do navegador"
      appliesTo="Valem o tempo todo na extensão e, no Android, no Chrome e no Samsung Internet."
    >
      {BROWSER_PROTECTION_TARGETS.map((target) => (
        <ProtectionRow
          key={target}
          target={target}
          protection={readProtectionOverview(target, overview)}
          now={now}
          ruleChanges={ruleChanges}
        />
      ))}
    </RuleGroupSection>
  )
}
