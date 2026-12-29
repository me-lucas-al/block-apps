import { parseTimeOfDay } from '@block-apps/core'

const MINUTES_PER_HOUR = 60
const NOON = '12:00'

export function buildPickerStart(chosenTime: string): Date {
  const minuteOfDay = parseTimeOfDay(chosenTime || NOON)
  return new Date(2026, 0, 1, Math.floor(minuteOfDay / MINUTES_PER_HOUR), minuteOfDay % MINUTES_PER_HOUR)
}
