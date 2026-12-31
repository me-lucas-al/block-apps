import type { BlockRule, PendingRuleChange } from '@block-apps/core'
import { PageLink } from '../../../components/layout/PageLink'
import { describePendingRequest } from '../../../rules/changes/describePendingRequest'
import { describeRuleTarget } from '../../../rules/texts/describeRuleTarget'
import { PATHS } from '../../../routing/routes'

type PendingRequestsProps = {
  readonly pendingChanges: readonly PendingRuleChange[]
  readonly rules: readonly BlockRule[]
  readonly now: Date
}

export function PendingRequests({ pendingChanges, rules, now }: PendingRequestsProps) {
  if (pendingChanges.length === 0) return null

  const findName = (ruleId: string) => {
    const changedRule = rules.find(({ id }) => id === ruleId)
    return changedRule ? describeRuleTarget(changedRule) : 'Regra'
  }

  return (
    <section className="card card--waiting stack stack--snug">
      <h2>{pendingChanges.length === 1 ? 'Pedido em espera' : 'Pedidos em espera'}</h2>
      {pendingChanges.map((change) => (
        <p key={change.id}>
          <strong>{findName(change.ruleId)}:</strong> {describePendingRequest(change, now)}
        </p>
      ))}
      <PageLink path={PATHS.rules}>Ver em Regras</PageLink>
    </section>
  )
}
