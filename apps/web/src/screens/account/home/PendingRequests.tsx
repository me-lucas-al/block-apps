import type { PendingRuleChange } from '@block-apps/core'
import { PageLink } from '../../../components/layout/PageLink'
import { describePendingRequest } from '../../../rules/changes/describePendingRequest'
import { PATHS } from '../../../routing/routes'
import type { ListedRule } from './buildAccountSummary'

type PendingRequestsProps = {
  readonly pendingChanges: readonly PendingRuleChange[]
  readonly listedRules: readonly ListedRule[]
  readonly now: Date
}

export function PendingRequests({ pendingChanges, listedRules, now }: PendingRequestsProps) {
  if (pendingChanges.length === 0) return null

  const findName = (ruleId: string) =>
    listedRules.find(({ rule }) => rule.id === ruleId)?.name ?? 'Proteção do navegador'

  return (
    <section className="card card--waiting stack stack--snug">
      <h2>{pendingChanges.length === 1 ? 'Pedido em espera' : 'Pedidos em espera'}</h2>
      {pendingChanges.map((change) => (
        <p key={change.ruleId}>
          <strong>{findName(change.ruleId)}:</strong> {describePendingRequest(change, now)}
        </p>
      ))}
      <PageLink path={PATHS.rules}>Ver ou cancelar em Regras</PageLink>
    </section>
  )
}
