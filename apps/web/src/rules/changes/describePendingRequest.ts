import { describePendingChange, type PendingRuleChange, remainingMinutes } from '@block-apps/core'
import { describeRuleSchedule } from '../texts/describeRuleSchedule'
import { formatEffectiveMoment } from './describeEffectiveMoment'

function describeRequestedSchedule({ kind, mode, windows }: PendingRuleChange): string {
  if (kind !== 'update' || !mode) return ''
  return ` Vai ficar: ${describeRuleSchedule({ mode, windows: windows ?? [] })}.`
}

export function describePendingRequest(change: PendingRuleChange, now: Date): string {
  if (remainingMinutes(change.effectiveAt, now) === 0) return 'A espera acabou. Atualizando a regra.'
  const effectiveMoment = formatEffectiveMoment(change.effectiveAt)
  const countdown = `${describePendingChange(change, now)}, ${effectiveMoment}.`
  return `${countdown} Até lá, a regra atual vale.${describeRequestedSchedule(change)}`
}
