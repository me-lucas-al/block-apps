import { describe, expect, it, vi } from 'vitest'

vi.mock('react-native', () => ({ useWindowDimensions: () => ({ width: 390, height: 844 }) }))

import { resolveScreenPadding } from '../useScreenLayout'

describe('resolveScreenPadding', () => {
  it('uses comfortable margins on small, standard and wide screens', () => {
    expect(resolveScreenPadding(320)).toBe(20)
    expect(resolveScreenPadding(390)).toBe(24)
    expect(resolveScreenPadding(768)).toBe(32)
  })
})
