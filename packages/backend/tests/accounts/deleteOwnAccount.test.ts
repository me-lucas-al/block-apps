import { describe, expect, it } from 'vitest'
import { buildAdminBackend, type AdminBackend } from '../helpers/admin/buildAdminBackend'
import { ADMIN_ONE, ADMIN_TWO, FEDERATED_ADMIN, UNKNOWN_USER, USER_ONE } from '../helpers/admin/userIds'
import { callApi } from '../helpers/callApi'

const deleteAccount = (backend: AdminBackend, userId: string | null) =>
  callApi(backend.accountApp, { method: 'DELETE', path: '/account', userId })

const readDeletion = (backend: AdminBackend, userId: string) =>
  callApi(backend.accountApp, { method: 'GET', path: `/deleted-accounts/${userId}`, userId: null })

describe('delete own account', () => {
  it('erases the data, removes the user and reports the deletion', async () => {
    const backend = buildAdminBackend()
    expect((await readDeletion(backend, USER_ONE)).json).toEqual({ deleted: false })
    expect((await deleteAccount(backend, USER_ONE)).status).toBe(204)
    expect(backend.cognito.users.has(USER_ONE)).toBe(false)
    expect(backend.settings.erasedUserIds).toContain(USER_ONE)
    expect((await readDeletion(backend, USER_ONE)).json).toEqual({ deleted: true })
  })

  it('can be repeated after the directory failed halfway', async () => {
    const backend = buildAdminBackend()
    backend.cognito.failingCommands.add('AdminDeleteUserCommand')
    expect((await deleteAccount(backend, USER_ONE)).status).toBe(500)
    expect((await readDeletion(backend, USER_ONE)).json).toEqual({ deleted: false })
    backend.cognito.failingCommands.clear()
    expect((await deleteAccount(backend, USER_ONE)).status).toBe(204)
    expect(backend.cognito.users.has(USER_ONE)).toBe(false)
    expect((await readDeletion(backend, USER_ONE)).json).toEqual({ deleted: true })
  })

  it('keeps the user and reports no deletion when the data cannot be erased', async () => {
    const backend = buildAdminBackend()
    backend.settings.failErasures = true
    expect((await deleteAccount(backend, USER_ONE)).status).toBe(500)
    expect(backend.cognito.users.has(USER_ONE)).toBe(true)
    expect((await readDeletion(backend, USER_ONE)).json).toEqual({ deleted: false })
  })

  it('erases again after the user left, to catch writes that were in flight', async () => {
    const backend = buildAdminBackend()
    await deleteAccount(backend, USER_ONE)
    expect(backend.settings.erasedUserIds).toEqual([USER_ONE, USER_ONE])
  })

  it('finishes the deletion of a user that already left the directory', async () => {
    const backend = buildAdminBackend()
    expect((await deleteAccount(backend, UNKNOWN_USER)).status).toBe(204)
    expect(backend.settings.erasedUserIds).toEqual([UNKNOWN_USER])
    expect((await readDeletion(backend, UNKNOWN_USER)).json).toEqual({ deleted: true })
  })

  it('keeps the last usable admin and all of their data', async () => {
    const backend = buildAdminBackend()
    backend.cognito.users.delete(ADMIN_TWO)
    backend.cognito.users.delete('Google_104')
    expect((await deleteAccount(backend, ADMIN_ONE)).status).toBe(409)
    expect(backend.cognito.users.has(ADMIN_ONE)).toBe(true)
    expect(backend.settings.erasedUserIds).toEqual([])
    expect((await readDeletion(backend, ADMIN_ONE)).json).toEqual({ deleted: false })
  })

  it('lets a federated admin leave while other admins remain', async () => {
    const backend = buildAdminBackend()
    expect((await deleteAccount(backend, FEDERATED_ADMIN)).status).toBe(204)
    expect(backend.cognito.users.has('Google_104')).toBe(false)
  })

  it('refuses a deletion without a signed in user', async () => {
    expect((await deleteAccount(buildAdminBackend(), null)).status).toBe(401)
  })

  it('refuses to report on something that is not a user id', async () => {
    expect((await readDeletion(buildAdminBackend(), 'user1@example.com')).status).toBe(400)
  })
})
