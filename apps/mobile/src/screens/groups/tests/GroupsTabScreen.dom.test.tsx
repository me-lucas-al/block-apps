import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import type { ReactNode } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { GroupsTabScreen } from '../GroupsTabScreen'

vi.mock('react-native', async () => ({
  ...(await import('../../../../tests/helpers/reactNativeStub')),
  ScrollView: ({ children }: { children?: ReactNode }) => <div>{children}</div>,
}))

describe('GroupsTabScreen', () => {
  afterEach(cleanup)

  it('separates row edit tap from group toggle switch', () => {
    const onEditGroup = vi.fn()
    const onToggleGroup = vi.fn()
    const group = {
      id: 'g1',
      name: 'Redes sociais',
      enabled: true,
      items: [{ targetType: 'app' as const, target: 'com.instagram.android' }],
      updatedAt: '2026-12-31T00:00:00.000Z',
    }

    render(
      <GroupsTabScreen
        groups={[group]}
        error={null}
        busyGroupId={null}
        onAddGroup={vi.fn()}
        onEditGroup={onEditGroup}
        onToggleGroup={onToggleGroup}
      />,
    )

    expect(screen.queryByText('1 item · bloqueado')).not.toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Editar grupo Redes sociais' }))
    expect(onEditGroup).toHaveBeenCalledWith(group)

    fireEvent.click(screen.getByRole('switch', { name: 'Ativar grupo Redes sociais' }))
    expect(onToggleGroup).toHaveBeenCalledWith(group)
  })
})
