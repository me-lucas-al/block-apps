import { describe, expect, it } from 'vitest'
import { callApi } from '../helpers/callApi'
import { inMemoryBackendFactory } from '../helpers/backends/inMemoryBackendFactory'
import { useTestBackend } from '../helpers/useTestBackend'

describe('block groups API', () => {
  const backend = useTestBackend(inMemoryBackendFactory)

  it('creates, lists, toggles immediately and deletes a block group', async () => {
    const created = await callApi(backend().app, {
      method: 'POST',
      path: '/groups',
      body: {
        name: 'Redes sociais',
        items: [
          { targetType: 'app', target: 'com.instagram.android' },
          { targetType: 'site', target: 'https://instagram.com' },
        ],
      },
    })

    expect(created.status).toBe(201)
    const groupId = (created.json as { id: string }).id
    expect(created.json).toMatchObject({
      name: 'Redes sociais',
      enabled: true,
      items: [
        { targetType: 'app', target: 'com.instagram.android' },
        { targetType: 'site', target: 'instagram.com' },
      ],
    })

    const toggledOff = await callApi(backend().app, {
      method: 'PATCH',
      path: `/groups/${groupId}`,
      body: { enabled: false },
    })
    expect(toggledOff.status).toBe(200)
    expect(toggledOff.json).toMatchObject({ id: groupId, enabled: false })

    const listed = await callApi(backend().app, { method: 'GET', path: '/groups' })
    expect(listed.status).toBe(200)
    expect(listed.json).toHaveLength(1)

    const removed = await callApi(backend().app, { method: 'DELETE', path: `/groups/${groupId}` })
    expect(removed.status).toBe(204)

    const afterDelete = await callApi(backend().app, { method: 'GET', path: '/groups' })
    expect(afterDelete.json).toEqual([])
  })

  it('rejects invalid group names', async () => {
    const reply = await callApi(backend().app, {
      method: 'POST',
      path: '/groups',
      body: { name: '   ', items: [] },
    })
    expect(reply.status).toBe(400)
  })
})
