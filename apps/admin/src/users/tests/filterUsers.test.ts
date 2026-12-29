import { describe, expect, it } from 'vitest'
import type { AdminUser } from '../../ports/userTypes'
import { filterUsers } from '../filterUsers'

function buildUser(id: string, displayName: string | null): AdminUser {
  return {
    id,
    email: `${id}@exemplo.com`,
    displayName,
    role: 'user',
    cooldownHours: 24,
    createdAt: '2026-01-01T00:00:00Z',
    mustChangePassword: false,
  }
}

const USERS = [buildUser('ana', 'Ana Célia'), buildUser('bruno', null)]

describe('filterUsers', () => {
  it('returns everyone for an empty search', () => {
    expect(filterUsers(USERS, '  ')).toEqual(USERS)
  })

  it('ignores accents and case in the name', () => {
    expect(filterUsers(USERS, 'CELIA').map((user) => user.id)).toEqual(['ana'])
  })

  it('finds users without a name by e-mail', () => {
    expect(filterUsers(USERS, 'bruno@').map((user) => user.id)).toEqual(['bruno'])
  })
})
