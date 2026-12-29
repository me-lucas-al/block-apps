import { describe, expect, it } from 'vitest'
import { callApi } from '../helpers/callApi'
import { backendFactories } from '../helpers/testBackends'
import { useTestBackend } from '../helpers/useTestBackend'

const DELETED_AT = '2026-11-11T12:00:00.000Z'

describe.each(backendFactories)('requests from a deleted account ($name)', (factory) => {
  const backend = useTestBackend(factory)

  it.each(['/rules', '/pending-changes', '/devices', '/dns/profile.mobileconfig'])(
    'answers account-deleted on %s',
    async (path) => {
      await backend().deletedAccountStore.markAccountAsDeleted('user-1', DELETED_AT)
      const reply = await callApi(backend().app, { method: 'GET', path })
      expect(reply).toEqual({
        status: 410,
        json: { error: 'account deleted', code: 'account-deleted' },
      })
    },
  )

  it('keeps answering the other accounts', async () => {
    await backend().deletedAccountStore.markAccountAsDeleted('user-1', DELETED_AT)
    const reply = await callApi(backend().app, { method: 'GET', path: '/rules', userId: 'user-2' })
    expect(reply.status).toBe(200)
  })

  it('answers 401, never account-deleted, when there is no signed in user', async () => {
    const reply = await callApi(backend().app, { method: 'GET', path: '/rules', userId: null })
    expect(reply.status).toBe(401)
  })
})
