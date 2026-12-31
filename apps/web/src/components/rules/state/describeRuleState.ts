import { type BlockRule, isBlockedNow } from '@block-apps/core'
import { describeChangeMoment, formatClock, isSameDay } from './describeChangeMoment'
import { findNextChange } from './findNextChange'

const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000

export type RuleState = {
  readonly open: boolean
  readonly tileText: string
  readonly summary: string
}

function describeOpen(closingAt: Date | null, now: Date): string {
  if (!closingAt) return 'livre o tempo todo'
  if (isSameDay(closingAt, now)) return `livre até ${formatClock(closingAt)}`
  return `livre até ${describeChangeMoment(closingAt, now)}`
}

function describeBlocked(openingAt: Date | null, now: Date): string {
  if (!openingAt) return 'bloqueado o tempo todo'
  return `bloqueado, abre ${describeChangeMoment(openingAt, now)}`
}

export function describeRuleState(rule: BlockRule, now: Date): RuleState {
  const open = !isBlockedNow(rule, now)
  const changeAt = findNextChange(rule, now)
  const changesWithinADay = changeAt && changeAt.getTime() - now.getTime() <= MILLISECONDS_PER_DAY
  const tileText = changesWithinADay ? formatClock(changeAt) : 'livre'

  if (!open) return { open, tileText, summary: describeBlocked(changeAt, now) }
  return { open, tileText, summary: describeOpen(changeAt, now) }
}
