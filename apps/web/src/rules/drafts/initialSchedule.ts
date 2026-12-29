import type { RuleSchedule, TimeWindow } from '@block-apps/core'

export const DEFAULT_WINDOW: TimeWindow = {
  days: [1, 2, 3, 4, 5],
  start: '18:00',
  end: '20:00',
}

export const NEW_RULE_SCHEDULE: RuleSchedule = { mode: 'always', windows: [DEFAULT_WINDOW] }

export function startScheduleFromRule({ mode, windows }: RuleSchedule): RuleSchedule {
  return { mode, windows: windows.length > 0 ? windows : [DEFAULT_WINDOW] }
}
