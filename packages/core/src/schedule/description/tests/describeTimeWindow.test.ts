import { describe, expect, it } from 'vitest'
import type { DayOfWeek } from '../../../rules/blockRule'
import { describeTimeWindow } from '../describeTimeWindow'

function describeEvening(days: readonly DayOfWeek[]): string {
  return describeTimeWindow({ days, start: '18:00', end: '20:00' })
}

describe('describeTimeWindow', () => {
  it('joins consecutive days in a range', () => {
    expect(describeEvening([1, 2, 3, 4, 5])).toBe('seg a sex, 18:00 às 20:00')
  })

  it('lists separate days in week order', () => {
    expect(describeEvening([6, 0])).toBe('dom, sáb, 18:00 às 20:00')
  })

  it('names the whole week', () => {
    expect(describeEvening([0, 1, 2, 3, 4, 5, 6])).toBe('todos os dias, 18:00 às 20:00')
  })

  it('says when the window ends on the next day', () => {
    expect(describeTimeWindow({ days: [5], start: '22:00', end: '01:00' })).toBe(
      'sex, 22:00 às 01:00 do dia seguinte',
    )
  })
})
