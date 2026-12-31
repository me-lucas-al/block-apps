import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Services } from '../../../../services/createServices'
import { ServicesProvider } from '../../../../services/ServicesContext'
import { BlockGroupsSection } from '../BlockGroupsSection'

describe('BlockGroupsSection', () => {
  afterEach(cleanup)

  it('loads, toggles and edits block groups', async () => {
    const initialGroup = {
      id: 'g1',
      name: 'Redes',
      enabled: true,
      items: [{ targetType: 'site' as const, target: 'instagram.com' }],
      updatedAt: '2026-12-31T00:00:00.000Z',
    }
    const groupRepository = {
      listGroups: vi.fn().mockResolvedValue([initialGroup]),
      createGroup: vi.fn().mockResolvedValue({ ...initialGroup, id: 'g2', name: 'Foco' }),
      updateGroup: vi
        .fn()
        .mockResolvedValueOnce({ ...initialGroup, enabled: false })
        .mockResolvedValueOnce({ ...initialGroup, enabled: false, name: 'Redes sociais' }),
      deleteGroup: vi.fn().mockResolvedValue(undefined),
    }

    render(
      <ServicesProvider services={{ groupRepository } as unknown as Services}>
        <BlockGroupsSection />
      </ServicesProvider>,
    )

    expect(await screen.findByText('Redes')).not.toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Ativado' }))

    await waitFor(() => {
      expect(groupRepository.updateGroup).toHaveBeenCalledWith('g1', { enabled: false })
    })
    expect(await screen.findByRole('button', { name: 'Desativado' })).not.toBeNull()

    fireEvent.click(screen.getByRole('button', { name: 'Editar' }))
    fireEvent.change(screen.getByLabelText('Nome do grupo'), { target: { value: 'Redes sociais' } })
    fireEvent.click(screen.getByRole('button', { name: 'Salvar grupo' }))

    await waitFor(() => {
      expect(groupRepository.updateGroup).toHaveBeenCalledWith('g1', {
        name: 'Redes sociais',
        items: [{ targetType: 'site', target: 'instagram.com' }],
      })
    })
    expect(await screen.findByText('Redes sociais')).not.toBeNull()
  })
})
