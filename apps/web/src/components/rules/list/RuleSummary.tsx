import type { BlockRule, PendingRuleChange } from '@block-apps/core'
import type { Ref } from 'react'
import { describePendingRequest } from '../../../rules/changes/describePendingRequest'
import { describeRuleSchedule } from '../../../rules/texts/describeRuleSchedule'
import { describeRuleTarget } from '../../../rules/texts/describeRuleTarget'
import { describeRuleState } from '../state/describeRuleState'
import { RuleTile } from '../state/RuleTile'
import { TodayStrip } from '../state/TodayStrip'

type RuleSummaryProps = {
  readonly rule: BlockRule
  readonly pendingChange: PendingRuleChange | undefined
  readonly now: Date
  readonly nameRef?: Ref<HTMLHeadingElement>
}

export function RuleSummary({ rule, pendingChange, now, nameRef }: RuleSummaryProps) {
  const state = describeRuleState(rule, now)

  return (
    <>
      <div className="rule__identity">
        <RuleTile state={state} />
        <div>
          <h3 ref={nameRef} tabIndex={-1} className="rule__name">
            {describeRuleTarget(rule)}
          </h3>
          <p className="muted">{describeRuleSchedule(rule)}</p>
          <p className="visually-hidden">Agora: {state.summary}.</p>
        </div>
      </div>
      <div className="rule__today">
        <span className="field__hint" aria-hidden="true">
          Hoje
        </span>
        <TodayStrip windows={rule.mode === 'always' ? [] : rule.windows} now={now} />
      </div>
      {pendingChange && (
        <p className="notice notice--warning rule__pending">{describePendingRequest(pendingChange, now)}</p>
      )}
    </>
  )
}
