import { type BlockRule, isBlockedNow } from '@block-apps/core'
import { findNextChange } from './findNextChange'

export type RuleState = {
  readonly open: boolean
  readonly changeTime: string | null
  readonly summary: string
}

export function formatClock(moment: Date): string {
  const minutes = moment.getMinutes()
  const minutesText = minutes === 0 ? '' : String(minutes).padStart(2, '0')
  return `${moment.getHours()}h${minutesText}`
}

function nameOpeningDay(openingAt: Date, now: Date): string {
  if (openingAt.toDateString() === now.toDateString()) return ''
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
  if (openingAt.toDateString() === tomorrow.toDateString()) return 'amanhã '
  return `${openingAt.toLocaleDateString('pt-BR', { weekday: 'long' })} `
}

function describeBlocked(openingAt: Date | null, now: Date): string {
  if (!openingAt) return 'bloqueado o tempo todo'
  return `bloqueado, abre ${nameOpeningDay(openingAt, now)}às ${formatClock(openingAt)}`
}

export function describeRuleState(rule: BlockRule, now: Date): RuleState {
  const open = !isBlockedNow(rule, now)
  const changeAt = findNextChange(rule, now)
  const changeTime = changeAt ? formatClock(changeAt) : null

  if (!open) return { open, changeTime, summary: describeBlocked(changeAt, now) }
  return { open, changeTime, summary: changeTime ? `livre até ${changeTime}` : 'livre o tempo todo' }
}
