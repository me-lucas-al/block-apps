import { type DayOfWeek, parseTimeOfDay, type TimeWindow, validateSchedule } from '@block-apps/core'
import { DAYS_FROM_MONDAY, type WeekDay } from '../daysFromMonday'

const MINUTES_PER_DAY = 24 * 60
const DAYS_PER_WEEK = 7

export type FreeSegment = {
  readonly startMinute: number
  readonly endMinute: number
}

export type FreeDay = WeekDay & { readonly segments: readonly FreeSegment[] }

function listSegmentsOnDay(window: TimeWindow, day: DayOfWeek): FreeSegment[] {
  const startMinute = parseTimeOfDay(window.start)
  const endMinute = parseTimeOfDay(window.end)
  const startsOnDay = window.days.includes(day)
  if (startMinute < endMinute) return startsOnDay ? [{ startMinute, endMinute }] : []

  const startedOnPreviousDay = window.days.some(
    (startDay) => (startDay + 1) % DAYS_PER_WEEK === day,
  )
  const morningPart = startedOnPreviousDay && endMinute > 0 ? [{ startMinute: 0, endMinute }] : []
  const eveningPart = startsOnDay ? [{ startMinute, endMinute: MINUTES_PER_DAY }] : []
  return [...morningPart, ...eveningPart]
}

export function buildFreeSegments(windows: readonly TimeWindow[]): readonly FreeDay[] {
  const completeWindows = windows.filter((window) => !validateSchedule('schedule', [window]))
  return DAYS_FROM_MONDAY.map((weekDay) => ({
    ...weekDay,
    segments: completeWindows.flatMap((window) => listSegmentsOnDay(window, weekDay.day)),
  }))
}

export function toDayPercentage(minutes: number): string {
  return `${(minutes / MINUTES_PER_DAY) * 100}%`
}
