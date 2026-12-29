import {
  buildDaySegments,
  type DayOfWeek,
  type DaySegment,
  parseTimeOfDay,
  type TimeWindow,
  validateSchedule,
} from '@block-apps/core'
import { DAYS_FROM_MONDAY, type WeekDay } from './daysFromMonday'

const DAYS_PER_WEEK = 7

export type WeekDaySegments = WeekDay & { readonly segments: readonly DaySegment[] }

function listSegmentsOnDay(window: TimeWindow, day: DayOfWeek): readonly DaySegment[] {
  const openingMinute = parseTimeOfDay(window.start)
  const opensOnDay = window.days.includes(day)
  const openedOnPreviousDay = window.days.some((openingDay) => (openingDay + 1) % DAYS_PER_WEEK === day)

  return buildDaySegments(window).filter(({ startMinute }) =>
    startMinute === openingMinute ? opensOnDay : openedOnPreviousDay,
  )
}

export function buildWeekSegments(windows: readonly TimeWindow[]): readonly WeekDaySegments[] {
  const completeWindows = windows.filter((window) => !validateSchedule('schedule', [window]))
  return DAYS_FROM_MONDAY.map((weekDay) => ({
    ...weekDay,
    segments: completeWindows.flatMap((window) => listSegmentsOnDay(window, weekDay.day)),
  }))
}
