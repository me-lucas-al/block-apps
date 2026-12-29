import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { act } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { AdminUser } from '../../ports/userTypes'
import type { Services } from '../../services/createServices'
import { ServicesProvider } from '../../services/ServicesContext'
import { UsersScreen } from '../UsersScreen'

const USER: AdminUser = {
  id: 'user-1',
  email: 'ana@exemplo.com',
  displayName: 'Ana',
  role: 'user',
  cooldownHours: 24,
  createdAt: '2026-01-01T00:00:00Z',
  mustChangePassword: false,
}

async function failToListUsers(): Promise<AdminUser[]> {
  throw new TypeError('Failed to fetch')
}

function renderUsersScreen(listUsers: () => Promise<AdminUser[]>) {
  const services = { users: { list: listUsers, remove: async () => {} } } as unknown as Services
  return render(
    <ServicesProvider services={services}>
      <UsersScreen currentUserId="admin-1" />
    </ServicesProvider>,
  )
}

describe('UsersScreen', () => {
  afterEach(cleanup)

  it('keeps the loaded users and the search while a failed reload is retried', async () => {
    const listUsers = vi.fn(async () => [USER])
    renderUsersScreen(listUsers)
    const searchField = await screen.findByLabelText('Buscar por nome ou e-mail')
    fireEvent.change(searchField, { target: { value: 'ana' } })
    listUsers.mockImplementation(failToListUsers)
    fireEvent.click(screen.getByLabelText('Excluir ana@exemplo.com'))
    await act(async () => fireEvent.click(screen.getByText('Excluir usuário')))

    fireEvent.click(await screen.findByText('Tentar de novo'))

    expect(screen.getByText('ana@exemplo.com')).toBeTruthy()
    expect(screen.getByLabelText<HTMLInputElement>('Buscar por nome ou e-mail').value).toBe('ana')
    expect(screen.queryByText('Carregando usuários…')).toBeNull()
    expect(await screen.findByText('Tentar de novo')).toBeTruthy()
  })
})
