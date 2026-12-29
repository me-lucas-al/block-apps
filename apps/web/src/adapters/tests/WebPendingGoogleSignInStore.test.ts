import { describe, expect, it } from 'vitest'
import { FakeStorage } from '../../tests/helpers/FakeStorage'
import { WebPendingGoogleSignInStore } from '../WebPendingGoogleSignInStore'

const PENDING_SIGN_IN = { verifier: 'verifier', state: 'state' }

describe('WebPendingGoogleSignInStore', () => {
  it('survives a page reload that keeps the same storage', () => {
    const storage = new FakeStorage()
    new WebPendingGoogleSignInStore(storage).savePendingSignIn(PENDING_SIGN_IN)

    expect(new WebPendingGoogleSignInStore(storage).takePendingSignIn()).toEqual(PENDING_SIGN_IN)
  })

  it('gives the pending sign in only once', () => {
    const store = new WebPendingGoogleSignInStore(new FakeStorage())
    store.savePendingSignIn(PENDING_SIGN_IN)
    store.takePendingSignIn()

    expect(store.takePendingSignIn()).toBeNull()
  })

  it.each(['invalid json', 'null', '{"verifier":"verifier"}', '{"verifier":"verifier","state":""}'])(
    'ignores the malformed text %s',
    (malformedText) => {
      const storage = new FakeStorage()
      storage.setItem('block_apps_web_google_sign_in', malformedText)

      expect(new WebPendingGoogleSignInStore(storage).takePendingSignIn()).toBeNull()
    },
  )
})
