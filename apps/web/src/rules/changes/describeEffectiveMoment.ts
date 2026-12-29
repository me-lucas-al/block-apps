import { formatRemaining } from '@block-apps/core'

export function formatEffectiveMoment(effectiveAt: string): string {
  const effectiveMoment = new Date(effectiveAt)
  const dayText = effectiveMoment.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })
  const timeText = effectiveMoment.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
  return `${dayText} às ${timeText}`
}

export function describeEffectiveMoment(effectiveAt: string, now: Date): string {
  return `${formatEffectiveMoment(effectiveAt)} (daqui a ${formatRemaining(effectiveAt, now)})`
}
