import { describe, expect, it } from 'vitest'
import { formatCreationDate } from '../formatCreationDate'

describe('formatCreationDate', () => {
  it('uses the Brazilian format', () => {
    expect(formatCreationDate('2026-05-07T12:00:00Z')).toBe('07/05/2026')
  })

  it('shows a dash for an invalid date', () => {
    expect(formatCreationDate('')).toBe('—')
  })
})
