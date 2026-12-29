import { describe, expect, it, vi } from 'vitest'
import { HttpAccountGateway } from '../../src/repositories/http/account/HttpAccountGateway'

const USER_ID = '33333333-3333-4333-8333-333333333333'

function buildGateway(reply: unknown) {
  const get = vi.fn().mockResolvedValue(reply)
  const deleteResource = vi.fn().mockResolvedValue(undefined)
  return { gateway: new HttpAccountGateway({ get, delete: deleteResource }), get, deleteResource }
}

describe('HttpAccountGateway', () => {
  it('deletes the account of the signed in user', async () => {
    const { gateway, deleteResource } = buildGateway(undefined)
    await gateway.deleteOwnAccount()
    expect(deleteResource).toHaveBeenCalledWith('/account')
  })

  it('asks whether one account was deleted', async () => {
    const { gateway, get } = buildGateway({ deleted: true })
    expect(await gateway.isAccountDeleted(USER_ID)).toBe(true)
    expect(get).toHaveBeenCalledWith(`/deleted-accounts/${USER_ID}`)
  })

  it.each([{ deleted: false }, { deleted: 'true' }, {}, undefined, '<html>'])(
    'never takes %j for a deletion',
    async (reply) => {
      expect(await buildGateway(reply).gateway.isAccountDeleted(USER_ID)).toBe(false)
    },
  )
})
