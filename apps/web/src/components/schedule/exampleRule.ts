import type { BlockRule } from '@block-apps/core'

export const EXAMPLE_RULE: BlockRule = {
  id: 'app~com.instagram.android',
  targetType: 'app',
  target: 'com.instagram.android',
  mode: 'schedule',
  windows: [
    { days: [1, 2, 3, 4, 5], start: '12:00', end: '13:00' },
    { days: [1, 2, 3, 4, 5], start: '19:00', end: '21:00' },
    { days: [0, 6], start: '10:00', end: '14:00' },
  ],
}
