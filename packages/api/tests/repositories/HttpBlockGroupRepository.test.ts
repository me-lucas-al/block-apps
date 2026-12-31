import { describe, expect, it, vi } from 'vitest'
import { HttpApiClient } from '../../src/http/client/HttpApiClient'
import { HttpBlockGroupRepository } from '../../src/repositories/http/groups/HttpBlockGroupRepository'

const SAMPLE_GROUP = {
  id: 'group-1',
  name: 'Redes sociais',
  enabled: true,
  items: [{ targetType: 'site' as const, target: 'instagram.com' }],
  updatedAt: '2026-12-31T12:00:00.000Z',
}

describe('HttpBlockGroupRepository', () => {
  it('lists, creates, toggles and deletes groups against /groups endpoints', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(Response.json([SAMPLE_GROUP]))
      .mockResolvedValueOnce(Response.json(SAMPLE_GROUP, { status: 201 }))
      .mockResolvedValueOnce(Response.json({ ...SAMPLE_GROUP, enabled: false }))
      .mockResolvedValueOnce(new Response(null, { status: 204 }))
    vi.stubGlobal('fetch', fetchMock)
    const client = new HttpApiClient({ baseUrl: 'https://api.test', getToken: async () => 'tok' })
    const repo = new HttpBlockGroupRepository(client)

    expect(await repo.listGroups()).toEqual([SAMPLE_GROUP])
    expect(await repo.createGroup({ name: 'Redes sociais', items: SAMPLE_GROUP.items })).toEqual(
      SAMPLE_GROUP,
    )
    expect(await repo.updateGroup('group-1', { enabled: false })).toMatchObject({ enabled: false })
    await repo.deleteGroup('group-1')

    expect(fetchMock).toHaveBeenNthCalledWith(
      3,
      'https://api.test/groups/group-1',
      expect.objectContaining({ method: 'PATCH', body: JSON.stringify({ enabled: false }) }),
    )
    expect(fetchMock).toHaveBeenNthCalledWith(
      4,
      'https://api.test/groups/group-1',
      expect.objectContaining({ method: 'DELETE' }),
    )
  })
})
