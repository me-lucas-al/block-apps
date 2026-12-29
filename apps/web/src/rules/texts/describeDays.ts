import type { DayOfWeek } from '@block-apps/core'
import { DAYS_FROM_MONDAY } from '../../components/schedule/daysFromMonday'

const TEXT_BY_COMMON_DAYS: ReadonlyMap<string, string> = new Map([
  ['1,2,3,4,5,6,0', 'todos os dias'],
  ['1,2,3,4,5', 'seg a sex'],
])

export function describeDays(days: readonly DayOfWeek[]): string {
  const chosenDays = DAYS_FROM_MONDAY.filter(({ day }) => days.includes(day))
  const commonText = TEXT_BY_COMMON_DAYS.get(chosenDays.map(({ day }) => day).join(','))
  if (commonText) return commonText

  const labels = chosenDays.map(({ label }) => label)
  if (labels.length < 2) return labels.join('')
  return `${labels.slice(0, -1).join(', ')} e ${labels.at(-1)}`
}
