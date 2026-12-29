import { describe, expect, it } from 'vitest'
import { FakeStorage } from '../../tests/helpers/FakeStorage'
import { WebSessionStorage } from '../WebSessionStorage'

const TOKENS = {
  accessToken: 'access',
  idToken: 'id',
  refreshToken: 'refresh',
  email: 'pessoa@example.com',
}

describe('WebSessionStorage', () => {
  it('saves, loads and clears the session tokens', async () => {
    const sessionStorage = new WebSessionStorage(new FakeStorage())

    expect(await sessionStorage.load()).toBeNull()
    await sessionStorage.save(TOKENS)
    expect(await sessionStorage.load()).toEqual(TOKENS)
    await sessionStorage.clear()
    expect(await sessionStorage.load()).toBeNull()
  })

  it('ignores a corrupted session', async () => {
    const storage = new FakeStorage()
    storage.setItem('block_apps_web_tokens', 'invalid json')

    expect(await new WebSessionStorage(storage).load()).toBeNull()
  })
})
