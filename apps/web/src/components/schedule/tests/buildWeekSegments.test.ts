import type { TimeWindow } from '@block-apps/core'
import { describe, expect, it } from 'vitest'
import { buildWeekSegments } from '../buildWeekSegments'

function listSegmentsByLabel(windows: readonly TimeWindow[]) {
  return Object.fromEntries(
    buildWeekSegments(windows)
      .filter(({ segments }) => segments.length > 0)
      .map(({ label, segments }) => [label, segments]),
  )
}

describe('buildWeekSegments', () => {
  it('starts the week on Monday', () => {
    expect(buildWeekSegments([]).map(({ label }) => label)).toEqual([
      'seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom',
    ])
  })

  it('marks the window on each chosen day', () => {
    expect(listSegmentsByLabel([{ days: [1, 3], start: '18:00', end: '20:30' }])).toEqual({
      seg: [{ startMinute: 1080, endMinute: 1230 }],
      qua: [{ startMinute: 1080, endMinute: 1230 }],
    })
  })

  it('carries a window past midnight to the next day', () => {
    expect(listSegmentsByLabel([{ days: [6], start: '22:00', end: '02:00' }])).toEqual({
      sáb: [{ startMinute: 1320, endMinute: 1440 }],
      dom: [{ startMinute: 0, endMinute: 120 }],
    })
  })

  it('stays on the same day when the window ends at midnight', () => {
    expect(listSegmentsByLabel([{ days: [6], start: '22:00', end: '00:00' }])).toEqual({
      sáb: [{ startMinute: 1320, endMinute: 1440 }],
    })
  })

  it('ignores a window that is still incomplete', () => {
    expect(listSegmentsByLabel([{ days: [1], start: '', end: '20:00' }])).toEqual({})
  })
})
