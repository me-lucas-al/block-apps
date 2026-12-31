import { describe, expect, it } from 'vitest'
import { callApi } from '../helpers/callApi'
import { inMemoryBackendFactory } from '../helpers/backends/inMemoryBackendFactory'
import { useTestBackend } from '../helpers/useTestBackend'

describe('profile photo API', () => {
  const backend = useTestBackend(inMemoryBackendFactory)

  it('returns null initially, creates upload URL, returns read URL and deletes photo', async () => {
    const empty = await callApi(backend().app, { method: 'GET', path: '/profile/photo' })
    expect(empty).toEqual({ status: 200, json: { photoUrl: null } })

    const upload = await callApi(backend().app, {
      method: 'POST',
      path: '/profile/photo/upload-url',
      body: { contentType: 'image/jpeg' },
    })
    expect(upload.status).toBe(200)
    expect((upload.json as { uploadUrl: string }).uploadUrl).toContain('image%2Fjpeg')

    const present = await callApi(backend().app, { method: 'GET', path: '/profile/photo' })
    expect(present.status).toBe(200)
    expect((present.json as { photoUrl: string }).photoUrl).toContain('/avatars/user-1')

    const removed = await callApi(backend().app, { method: 'DELETE', path: '/profile/photo' })
    expect(removed.status).toBe(204)

    const emptyAgain = await callApi(backend().app, { method: 'GET', path: '/profile/photo' })
    expect(emptyAgain).toEqual({ status: 200, json: { photoUrl: null } })
  })

  it('rejects unsupported content types', async () => {
    const reply = await callApi(backend().app, {
      method: 'POST',
      path: '/profile/photo/upload-url',
      body: { contentType: 'image/svg+xml' },
    })
    expect(reply.status).toBe(400)
  })
})
