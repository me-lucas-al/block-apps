import type { BlockGroup, BlockRule } from '@block-apps/core'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { vi } from 'vitest'
import { StatusHeroBlock } from '../StatusHeroBlock'

vi.mock('react-native', () => import('../../../../tests/helpers/reactNativeStub'))

describe('StatusHeroBlock', () => {
  afterEach(cleanup)

  it('summarizes blocked items, active opening window and 24h timeline segments', () => {
    const rules: BlockRule[] = [
      { id: 'r1', targetType: 'app', target: 'com.instagram.android', mode: 'always', windows: [] },
      {
        id: 'r2',
        targetType: 'app',
        target: 'com.google.android.youtube',
        mode: 'schedule',
        windows: [{ days: [4], start: '18:00', end: '20:00' }],
      },
    ]
    const groups: BlockGroup[] = [
      { id: 'g1', name: 'Redes', enabled: true, items: [], updatedAt: '2026-12-31T00:00:00.000Z' },
      { id: 'g2', name: 'Vídeos', enabled: true, items: [], updatedAt: '2026-12-31T00:00:00.000Z' },
    ]
    const now = new Date(2026, 11, 31, 18, 30)

    render(
      <StatusHeroBlock
        rules={rules}
        groups={groups}
        labelForRule={(rule) => (rule.id === 'r1' ? 'Instagram' : 'YouTube')}
        now={now}
      />,
    )

    expect(screen.queryByText('Instagram e 2 grupos bloqueados')).not.toBeNull()
    expect(screen.queryByText('liberado das 18h às 20h')).not.toBeNull()
    expect(screen.getAllByTestId('timeline-open-segment')).toHaveLength(1)
    expect(screen.getByTestId('timeline-now')).not.toBeNull()
  })
})
