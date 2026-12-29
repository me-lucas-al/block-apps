import { describe, expect, it } from 'vitest'
import { buildWeekSchedule } from '../buildWeekSchedule'
import { EXAMPLE_RULE } from '../exampleRule'

function listOpenHours(dayLabel: string): number[] {
  const daySchedule = buildWeekSchedule(EXAMPLE_RULE).find(({ label }) => label === dayLabel)
  return (daySchedule?.blockedHours ?? []).flatMap((blocked, hour) => (blocked ? [] : [hour]))
}

describe('buildWeekSchedule', () => {
  it('starts the week on Monday and covers every hour', () => {
    const week = buildWeekSchedule(EXAMPLE_RULE)

    expect(week.map(({ label }) => label)).toEqual(['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom'])
    expect(week.every(({ blockedHours }) => blockedHours.length === 24)).toBe(true)
  })

  it('opens only the allowed windows of each day', () => {
    expect(listOpenHours('seg')).toEqual([12, 19, 20])
    expect(listOpenHours('dom')).toEqual([10, 11, 12, 13])
  })
})
