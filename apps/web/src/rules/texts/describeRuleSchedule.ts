import { describeTimeWindow, type RuleSchedule } from '@block-apps/core'

export function describeRuleSchedule({ mode, windows }: RuleSchedule): string {
  if (mode === 'always') return 'Sempre bloqueado'
  return `Liberado só ${windows.map(describeTimeWindow).join('; ')}`
}
