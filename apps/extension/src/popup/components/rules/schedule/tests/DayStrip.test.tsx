import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { DayStrip } from '../DayStrip'

function countOpenSegments(start: string, end: string): number {
  const markup = renderToStaticMarkup(<DayStrip window={{ start, end }} />)
  return markup.split('day-strip__open').length - 1
}

describe('DayStrip', () => {
  it('lights the allowed part of the day', () => {
    expect(countOpenSegments('18:00', '20:00')).toBe(1)
  })

  it('lights both ends of a window that crosses midnight', () => {
    expect(countOpenSegments('22:00', '02:00')).toBe(2)
  })

  it('stays shut while a time is still empty', () => {
    expect(countOpenSegments('', '20:00')).toBe(0)
  })
})
