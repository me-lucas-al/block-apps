import { describe, expect, it } from 'vitest'
import { buildPickerStart } from '../buildPickerStart'
import { formatTimeOfDay } from '../formatTimeOfDay'

describe('time picker conversion', () => {
  it.each(['00:00', '08:05', '18:30', '23:59'])('keeps %s after opening and confirming', (timeOfDay) => {
    expect(formatTimeOfDay(buildPickerStart(timeOfDay))).toBe(timeOfDay)
  })

  it('suggests noon while the time is still blank', () => {
    expect(formatTimeOfDay(buildPickerStart(''))).toBe('12:00')
  })
})
