import type { BlockRule, PendingRuleChange } from '@block-apps/core'
import type { Ref } from 'react'
import { describePendingRequest } from '../../../rules/changes/describePendingRequest'
import { describeRuleSchedule } from '../../../rules/texts/describeRuleSchedule'
import { describeRuleTarget } from '../../../rules/texts/describeRuleTarget'

type RuleSummaryProps = {
  readonly rule: BlockRule
  readonly pendingChange: PendingRuleChange | undefined
  readonly now: Date
  readonly nameRef?: Ref<HTMLHeadingElement>
}

export function RuleSummary({ rule, pendingChange, now, nameRef }: RuleSummaryProps) {
  return (
    <div className="rule-summary">
      <h3 ref={nameRef} tabIndex={-1}>
        {describeRuleTarget(rule)}
      </h3>
      <p>{describeRuleSchedule(rule)}</p>
      {pendingChange && (
        <p className="pending-request">{describePendingRequest(pendingChange, now)}</p>
      )}
    </div>
  )
}
