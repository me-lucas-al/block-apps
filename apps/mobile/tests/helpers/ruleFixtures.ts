import type { BlockRule, PendingRuleChange } from '@block-apps/core'

export const ALWAYS_BLOCKED_RULE: BlockRule = {
  id: 'app#com.example.social',
  targetType: 'app',
  target: 'com.example.social',
  mode: 'always',
  windows: [],
}

export const SCHEDULED_RULE: BlockRule = {
  ...ALWAYS_BLOCKED_RULE,
  mode: 'schedule',
  windows: [
    { days: [1, 2, 3, 4, 5], start: '18:00', end: '20:00' },
    { days: [6], start: '22:00', end: '02:00' },
  ],
}

export function buildPendingChange(kind: PendingRuleChange['kind']): PendingRuleChange {
  return {
    id: 'change-1',
    ruleId: ALWAYS_BLOCKED_RULE.id,
    kind,
    mode: null,
    windows: null,
    effectiveAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
  }
}
