import { describe, expect, it } from 'vitest'
import { callApi } from '../helpers/callApi'
import { backendFactories } from '../helpers/testBackends'
import { useTestBackend } from '../helpers/useTestBackend'

const CHANGED_AT = '2026-11-11T12:00:00.000Z'

describe.each(backendFactories)('requests from a deleted account ($name)', (factory) => {
  const backend = useTestBackend(factory)

  it.each(['/rules', '/pending-changes', '/devices', '/dns/profile.mobileconfig'])(
    'answers account-deleted on %s',
    async (path) => {
      await backend().deletedAccountStore.saveDeletionState('user-1', 'finished', CHANGED_AT)
      const reply = await callApi(backend().app, { method: 'GET', path })
      expect(reply).toEqual({
        status: 410,
        json: { error: 'account deleted', code: 'account-deleted' },
      })
    },
  )

  it('refuses writes, without reporting a deletion, while the deletion is not finished', async () => {
    await backend().deletedAccountStore.saveDeletionState('user-1', 'started', CHANGED_AT)
    const body = { targetType: 'site', target: 'a.com', mode: 'always' }
    const reply = await callApi(backend().app, { method: 'POST', path: '/rules', body })
    expect(reply).toEqual({
      status: 409,
      json: { error: 'account deletion in progress', code: 'account-deletion-in-progress' },
    })
  })

  it('keeps answering the other accounts', async () => {
    await backend().deletedAccountStore.saveDeletionState('user-1', 'finished', CHANGED_AT)
    const reply = await callApi(backend().app, { method: 'GET', path: '/rules', userId: 'user-2' })
    expect(reply.status).toBe(200)
  })

  it('answers 401, never account-deleted, when there is no signed in user', async () => {
    const reply = await callApi(backend().app, { method: 'GET', path: '/rules', userId: null })
    expect(reply.status).toBe(401)
  })
})
