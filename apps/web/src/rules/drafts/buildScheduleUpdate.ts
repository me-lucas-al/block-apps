import type { RuleUpdateInput } from '@block-apps/api'
import { type RuleSchedule, validateSchedule } from '@block-apps/core'
import { RuleDraftError } from './RuleDraftError'

export function buildScheduleUpdate({ mode, windows }: RuleSchedule): RuleUpdateInput {
  const scheduleProblem = validateSchedule(mode, windows)
  if (scheduleProblem) throw new RuleDraftError(scheduleProblem)
  return { mode, windows: mode === 'schedule' ? windows : [] }
}
