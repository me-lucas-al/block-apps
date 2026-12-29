import type { RuleSchedule, TimeWindow } from '@block-apps/core'
import { describeDays } from './describeDays'

export function endsOnNextDay({ start, end }: TimeWindow): boolean {
  return start !== '' && end !== '' && start > end
}

function describeWindow(window: TimeWindow): string {
  const nextDayText = endsOnNextDay(window) ? ' do dia seguinte' : ''
  return `${describeDays(window.days)}, das ${window.start} às ${window.end}${nextDayText}`
}

export function describeRuleSchedule({ mode, windows }: RuleSchedule): string {
  if (mode === 'always') return 'Bloqueio o tempo todo'
  return `Liberado só ${windows.map(describeWindow).join('; ')}`
}
