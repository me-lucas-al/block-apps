import { ClosedLockIcon } from '../../lock/ClosedLockIcon'
import type { RuleState } from './describeRuleState'

type RuleTileProps = {
  readonly state: RuleState
}

export function RuleTile({ state }: RuleTileProps) {
  return (
    <span className="rule-tile" data-open={state.open ? '' : undefined} aria-hidden="true">
      {state.open ? (state.changeTime ?? 'livre') : <ClosedLockIcon />}
    </span>
  )
}
