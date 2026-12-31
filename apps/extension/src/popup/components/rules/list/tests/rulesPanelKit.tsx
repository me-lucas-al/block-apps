import type { BlockRule, PendingRuleChange } from '@block-apps/core'
import { render } from '@testing-library/react'
import type { Services } from '../../../../services/createServices'
import { ServicesProvider } from '../../../../services/ServicesContext'
import { RulesPanel } from '../RulesPanel'

const BLOCKED_SITE: BlockRule = {
  id: 'rule-1',
  targetType: 'site',
  target: 'example.com',
  mode: 'always',
  windows: [],
}

const PENDING_REMOVAL: PendingRuleChange = {
  id: 'rule-1',
  ruleId: 'rule-1',
  kind: 'delete',
  mode: null,
  windows: null,
  effectiveAt: '2100-01-01T00:00:00.000Z',
}

export function renderRulesPanel(listRules: () => Promise<BlockRule[]>) {
  const services = {
    ruleRepository: { list: listRules, create: async () => BLOCKED_SITE },
    pendingRuleChanges: {
      applyDueChanges: async () => {},
      listPendingChanges: async () => [PENDING_REMOVAL],
      cancelPendingChange: async () => {},
      requestRemoval: async () => PENDING_REMOVAL,
    },
    background: { notifyRulesChanged: () => {} },
    ruleProtection: { runProtected: <T,>(action: () => Promise<T>) => action() },
  } as unknown as Services

  return render(
    <ServicesProvider services={services}>
      <RulesPanel />
    </ServicesProvider>,
  )
}

export async function listBlockedSite(): Promise<BlockRule[]> {
  return [BLOCKED_SITE]
}

export async function failToListRules(): Promise<BlockRule[]> {
  throw new TypeError('Failed to fetch')
}
