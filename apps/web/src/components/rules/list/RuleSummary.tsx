import type { BlockRule, PendingRuleChange } from '@block-apps/core'
import type { Ref } from 'react'
import { describePendingRequest } from '../../../rules/changes/describePendingRequest'
import { describeRuleTarget } from '../../../rules/texts/describeRuleTarget'
import { AllowedWindows } from './AllowedWindows'

type RuleSummaryProps = {
  readonly rule: BlockRule
  readonly pendingChange: PendingRuleChange | undefined
  readonly now: Date
  readonly nameRef?: Ref<HTMLHeadingElement>
}

export function RuleSummary({ rule, pendingChange, now, nameRef }: RuleSummaryProps) {
  return (
    <>
      <h3 ref={nameRef} tabIndex={-1} className="rule__name">
        {describeRuleTarget(rule)}
      </h3>
      <div className="rule__details">
        {rule.mode === 'always' ? (
          <p className="muted">Sempre bloqueado</p>
        ) : (
          <AllowedWindows windows={rule.windows} />
        )}
        {pendingChange && (
          <p className="notice notice--warning">{describePendingRequest(pendingChange, now)}</p>
        )}
      </div>
    </>
  )
}
