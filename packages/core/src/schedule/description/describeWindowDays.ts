import type { DayOfWeek } from '../../rules/blockRule'

const SHORT_DAY_NAMES: Readonly<Record<DayOfWeek, string>> = {
  0: 'dom',
  1: 'seg',
  2: 'ter',
  3: 'qua',
  4: 'qui',
  5: 'sex',
  6: 'sáb',
}

const DAYS_PER_WEEK = 7
const SHORTEST_RANGE = 3

export function describeWindowDays(days: readonly DayOfWeek[]): string {
  const sortedDays = [...new Set(days)].sort((earlier, later) => earlier - later)
  const firstDay = sortedDays[0]
  const lastDay = sortedDays[sortedDays.length - 1]
  if (firstDay === undefined || lastDay === undefined) return 'nenhum dia'
  if (sortedDays.length === DAYS_PER_WEEK) return 'todos os dias'

  const isConsecutive = lastDay - firstDay === sortedDays.length - 1
  if (isConsecutive && sortedDays.length >= SHORTEST_RANGE) {
    return `${SHORT_DAY_NAMES[firstDay]} a ${SHORT_DAY_NAMES[lastDay]}`
  }
  return sortedDays.map((day) => SHORT_DAY_NAMES[day]).join(', ')
}
