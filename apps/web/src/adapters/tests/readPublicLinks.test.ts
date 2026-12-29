import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { readPublicLinks } from '../readPublicLinks'

const LINK_VARIABLES = [
  'VITE_SUPPORT_EMAIL',
  'VITE_PLAY_STORE_URL',
  'VITE_CHROME_STORE_URL',
  'VITE_EDGE_STORE_URL',
  'VITE_FIREFOX_STORE_URL',
]

describe('readPublicLinks', () => {
  beforeEach(() => {
    for (const variableName of LINK_VARIABLES) vi.stubEnv(variableName, '')
  })

  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('omits everything that is not configured', () => {
    expect(readPublicLinks()).toEqual({ supportEmail: null, stores: [] })
  })

  it('lists only the configured stores', () => {
    vi.stubEnv('VITE_SUPPORT_EMAIL', 'suporte@example.com')
    vi.stubEnv('VITE_FIREFOX_STORE_URL', 'https://firefox.test/block-apps')

    expect(readPublicLinks()).toEqual({
      supportEmail: 'suporte@example.com',
      stores: [{ storeName: 'Firefox Add-ons', url: 'https://firefox.test/block-apps' }],
    })
  })
})
