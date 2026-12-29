import { describe, expect, it } from 'vitest'
import { buildDaySegments } from '../buildDaySegments'

describe('buildDaySegments', () => {
  it('returns one segment for a window inside the day', () => {
    expect(buildDaySegments({ start: '18:00', end: '20:00' })).toEqual([
      { startMinute: 1080, endMinute: 1200 },
    ])
  })

  it('splits a window that crosses midnight', () => {
    expect(buildDaySegments({ start: '22:00', end: '01:00' })).toEqual([
      { startMinute: 0, endMinute: 60 },
      { startMinute: 1320, endMinute: 1440 },
    ])
  })

  it('returns a single segment when the window ends at midnight', () => {
    expect(buildDaySegments({ start: '22:00', end: '00:00' })).toEqual([
      { startMinute: 1320, endMinute: 1440 },
    ])
  })

  it('returns nothing for an empty window', () => {
    expect(buildDaySegments({ start: '10:00', end: '10:00' })).toEqual([])
  })
})
