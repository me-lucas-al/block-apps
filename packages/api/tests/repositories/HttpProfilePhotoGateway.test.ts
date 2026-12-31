import { describe, expect, it, vi } from 'vitest'
import { HttpApiClient } from '../../src/http/client/HttpApiClient'
import { HttpProfilePhotoGateway } from '../../src/repositories/http/profile/HttpProfilePhotoGateway'

describe('HttpProfilePhotoGateway', () => {
  it('reads photo URL, requests presigned upload URL and deletes photo', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(Response.json({ photoUrl: 'https://s3.test/avatars/u1' }))
      .mockResolvedValueOnce(Response.json({ uploadUrl: 'https://s3.test/put/u1' }))
      .mockResolvedValueOnce(new Response(null, { status: 204 }))
    vi.stubGlobal('fetch', fetchMock)
    const client = new HttpApiClient({ baseUrl: 'https://api.test', getToken: async () => 'tok' })
    const gateway = new HttpProfilePhotoGateway(client)

    expect(await gateway.readPhotoUrl()).toBe('https://s3.test/avatars/u1')
    expect(await gateway.createUploadUrl('image/jpeg')).toBe('https://s3.test/put/u1')
    await gateway.deletePhoto()

    expect(fetchMock).toHaveBeenNthCalledWith(
      2,
      'https://api.test/profile/photo/upload-url',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ contentType: 'image/jpeg' }),
      }),
    )
    expect(fetchMock).toHaveBeenNthCalledWith(
      3,
      'https://api.test/profile/photo',
      expect.objectContaining({ method: 'DELETE' }),
    )
  })
})
