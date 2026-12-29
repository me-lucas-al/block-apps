import type { TimeWindow } from '../../rules/blockRule'
import { parseTimeOfDay } from '../evaluation/parseTimeOfDay'

const MINUTES_PER_DAY = 24 * 60

export type DaySegment = { readonly startMinute: number; readonly endMinute: number }

export function buildDaySegments(window: Pick<TimeWindow, 'start' | 'end'>): readonly DaySegment[] {
  const startMinute = parseTimeOfDay(window.start)
  const endMinute = parseTimeOfDay(window.end)
  if (startMinute === endMinute) return []
  if (startMinute < endMinute) return [{ startMinute, endMinute }]
  return [
    { startMinute: 0, endMinute },
    { startMinute, endMinute: MINUTES_PER_DAY },
  ].filter((segment) => segment.startMinute < segment.endMinute)
}
