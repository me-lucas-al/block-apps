import { describe, expect, it } from 'vitest'
import { buildAdminBackend, type AdminBackend } from '../helpers/admin/buildAdminBackend'
import { UNKNOWN_USER, USER_ONE } from '../helpers/admin/userIds'
import { callApi } from '../helpers/callApi'

const STARTED_AT = '2026-11-11T12:00:00.000Z'

const readDeletion = (backend: AdminBackend, userId: string) =>
  callApi(backend.accountApp, { method: 'GET', path: `/deleted-accounts/${userId}`, userId: null })

describe('confirm an interrupted account deletion', () => {
  it('finishes the deletion when the user already left the directory', async () => {
    const backend = buildAdminBackend()
    await backend.deletedAccounts.saveDeletionState(UNKNOWN_USER, 'started', STARTED_AT)
    expect((await readDeletion(backend, UNKNOWN_USER)).json).toEqual({ deleted: true })
    expect(backend.settings.erasedUserIds).toEqual([UNKNOWN_USER])
    expect(await backend.deletedAccounts.readDeletionState(UNKNOWN_USER)).toBe('finished')
  })

  it('keeps the deletion open while the user is still in the directory', async () => {
    const backend = buildAdminBackend()
    await backend.deletedAccounts.saveDeletionState(USER_ONE, 'started', STARTED_AT)
    expect((await readDeletion(backend, USER_ONE)).json).toEqual({ deleted: false })
    expect(backend.settings.erasedUserIds).toEqual([])
  })

  it('erases nothing for a user without a started deletion', async () => {
    const backend = buildAdminBackend()
    expect((await readDeletion(backend, UNKNOWN_USER)).json).toEqual({ deleted: false })
    expect(backend.settings.erasedUserIds).toEqual([])
  })

  it('reports no deletion when the directory cannot be asked', async () => {
    const backend = buildAdminBackend()
    await backend.deletedAccounts.saveDeletionState(UNKNOWN_USER, 'started', STARTED_AT)
    backend.cognito.failingCommands.add('AdminGetUserCommand')
    expect((await readDeletion(backend, UNKNOWN_USER)).status).toBe(500)
    expect(await backend.deletedAccounts.readDeletionState(UNKNOWN_USER)).toBe('started')
  })
})
