import { useState } from 'react'
import type { RuleChanges } from '../../../hooks/rules/useRuleChanges'
import { filterRulesByText } from '../../../rules/overview/filterRulesByText'
import { groupRulesForList } from '../../../rules/overview/groupRulesForList'
import type { RulesOverview } from '../../../rules/overview/LoadRulesOverviewUseCase'
import { TextField } from '../../forms/fields/TextField'
import { RuleGroups } from './RuleGroups'

const RULE_COUNT_WITH_FILTER = 8

type RuleListProps = {
  readonly overview: RulesOverview
  readonly now: Date
  readonly ruleChanges: RuleChanges
}

export function RuleList({ overview, now, ruleChanges }: RuleListProps) {
  const [searchText, setSearchText] = useState('')
  const listedRuleCount = countListedRules(overview.rules)
  const filterVisible = listedRuleCount > RULE_COUNT_WITH_FILTER
  const visibleGroups = groupRulesForList(
    filterVisible ? filterRulesByText(overview.rules, searchText) : overview.rules,
  )

  if (listedRuleCount === 0) {
    return (
      <div className="empty">
        <strong>Nada bloqueado ainda</strong>
        <span>Crie a primeira regra em “Nova regra”: um app, um site ou uma palavra de busca.</span>
      </div>
    )
  }

  return (
    <>
      {filterVisible && (
        <TextField
          label="Procurar nas suas regras"
          type="search"
          autoComplete="off"
          value={searchText}
          onTextChange={setSearchText}
        />
      )}
      <p role="status" className={visibleGroups.length === 0 ? undefined : 'visually-hidden'}>
        {visibleGroups.length === 0 && 'Nenhuma regra com esse nome.'}
      </p>
      <RuleGroups
        groups={visibleGroups}
        pendingChanges={overview.pendingChanges}
        now={now}
        ruleChanges={ruleChanges}
      />
    </>
  )
}

function countListedRules(rules: RulesOverview['rules']): number {
  return groupRulesForList(rules).reduce((ruleCount, group) => ruleCount + group.rules.length, 0)
}
