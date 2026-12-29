import { isBlockedNow, type BlockRule, type DayOfWeek } from '@block-apps/core'

export type DaySchedule = {
  readonly day: DayOfWeek
  readonly label: string
  readonly blockedHours: readonly boolean[]
}

const DAYS_FROM_MONDAY: ReadonlyArray<readonly [DayOfWeek, string]> = [
  [1, 'seg'],
  [2, 'ter'],
  [3, 'qua'],
  [4, 'qui'],
  [5, 'sex'],
  [6, 'sáb'],
  [0, 'dom'],
]
const HOURS_OF_DAY = Array.from({ length: 24 }, (_, hour) => hour)

function buildMomentInWeek(day: DayOfWeek, hour: number): Date {
  const firstSundayOf2023 = 1
  return new Date(2023, 0, firstSundayOf2023 + day, hour)
}

export function buildWeekSchedule(rule: BlockRule): readonly DaySchedule[] {
  return DAYS_FROM_MONDAY.map(([day, label]) => ({
    day,
    label,
    blockedHours: HOURS_OF_DAY.map((hour) => isBlockedNow(rule, buildMomentInWeek(day, hour))),
  }))
}
