import { BLANK_WINDOW, type RuleSchedule } from '@block-apps/core'

export const NEW_RULE_SCHEDULE: RuleSchedule = { mode: 'always', windows: [BLANK_WINDOW] }

export function startScheduleFromRule({ mode, windows }: RuleSchedule): RuleSchedule {
  return { mode, windows: windows.length > 0 ? windows : [BLANK_WINDOW] }
}
