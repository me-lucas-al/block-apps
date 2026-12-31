import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { BlockGroupsCard } from '../BlockGroupsCard'

vi.mock('react-native', () => import('../../../../tests/helpers/reactNativeStub'))

describe('BlockGroupsCard', () => {
  afterEach(cleanup)

  it('renders groups and toggles enabled state immediately', () => {
    const onToggleGroup = vi.fn()
    const group = {
      id: 'g1',
      name: 'Redes sociais',
      enabled: true,
      items: [{ targetType: 'app' as const, target: 'com.instagram.android' }],
      updatedAt: '2026-12-31T00:00:00.000Z',
    }

    render(
      <BlockGroupsCard
        groups={[group]}
        error={null}
        busyGroupId={null}
        onAddGroup={vi.fn()}
        onToggleGroup={onToggleGroup}
        onDeleteGroup={vi.fn()}
      />,
    )

    expect(screen.queryByText('Redes sociais')).not.toBeNull()
    expect(screen.queryByText('1 item · Ativado')).not.toBeNull()

    fireEvent.click(screen.getByRole('switch', { name: 'Ativar grupo Redes sociais' }))
    expect(onToggleGroup).toHaveBeenCalledWith(group)
  })
})
