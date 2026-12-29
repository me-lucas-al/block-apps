import { isTighteningChange, type RuleSchedule, validateSchedule } from '@block-apps/core'

export function describeScheduleForecast(
  currentSchedule: RuleSchedule,
  requestedSchedule: RuleSchedule,
): string | null {
  if (validateSchedule(requestedSchedule.mode, requestedSchedule.windows)) return null
  if (isTighteningChange(currentSchedule, requestedSchedule)) {
    return 'Não libera nenhum horário novo: vale assim que você salvar.'
  }
  return 'Libera horários que hoje estão bloqueados: só vale depois da espera de segurança.'
}
