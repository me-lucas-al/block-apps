import { describe, expect, it, vi } from 'vitest'
import { WebPendingGoogleSignInStore } from '../../../adapters/WebPendingGoogleSignInStore'
import { FakeStorage } from '../../../tests/helpers/FakeStorage'
import { CompleteGoogleSignInUseCase } from '../CompleteGoogleSignInUseCase'
import { GoogleAccountLinkedError } from '../GoogleAccountLinkedError'
import { MissingPendingGoogleSignInError } from '../MissingPendingGoogleSignInError'
import { StartGoogleSignInUseCase } from '../StartGoogleSignInUseCase'

const REDIRECT_URI = 'https://site.test/entrar/google'
const AUTHORIZATION = { url: 'https://auth.test/authorize', verifier: 'verifier', state: 'expected' }

async function startSignIn() {
  const pendingSignInStore = new WebPendingGoogleSignInStore(new FakeStorage())
  const beginGoogleSignIn = vi.fn(async () => AUTHORIZATION)
  const openAuthorizePage = vi.fn()
  const exchangeOAuthCode = vi.fn(async () => undefined)
  await new StartGoogleSignInUseCase({
    authenticator: { beginGoogleSignIn },
    pendingSignInStore,
    redirectUri: REDIRECT_URI,
    openAuthorizePage,
  }).startGoogleSignIn()
  const completeUseCase = new CompleteGoogleSignInUseCase({
    authenticator: { exchangeOAuthCode },
    pendingSignInStore,
    redirectUri: REDIRECT_URI,
  })
  return { completeUseCase, beginGoogleSignIn, openAuthorizePage, exchangeOAuthCode }
}

describe('Google sign in by redirect', () => {
  it('opens the authorize page with the callback of this site', async () => {
    const { beginGoogleSignIn, openAuthorizePage } = await startSignIn()

    expect(beginGoogleSignIn).toHaveBeenCalledWith(REDIRECT_URI)
    expect(openAuthorizePage).toHaveBeenCalledWith(AUTHORIZATION.url)
  })

  it('exchanges the code with the stored verifier', async () => {
    const { completeUseCase, exchangeOAuthCode } = await startSignIn()
    await completeUseCase.completeGoogleSignIn(`${REDIRECT_URI}?code=abc&state=expected`)

    expect(exchangeOAuthCode).toHaveBeenCalledWith({
      code: 'abc',
      verifier: 'verifier',
      redirectUri: REDIRECT_URI,
    })
  })

  it.each(['?code=abc&state=other', '?code=abc', '?state=expected', '?error=access_denied&state=expected'])(
    'refuses the callback %s',
    async (callbackQuery) => {
      const { completeUseCase, exchangeOAuthCode } = await startSignIn()

      await expect(completeUseCase.completeGoogleSignIn(REDIRECT_URI + callbackQuery)).rejects.toThrow()
      expect(exchangeOAuthCode).not.toHaveBeenCalled()
    },
  )

  it.each(['', '&state=expected'])('recognizes a linked account with the state "%s"', async (stateQuery) => {
    const { completeUseCase, exchangeOAuthCode } = await startSignIn()
    const linkedQuery =
      '?error=invalid_request&error_description=PreSignUp+failed+with+error+GOOGLE_ACCOUNT_LINKED_PLEASE_SIGN_IN.'

    await expect(
      completeUseCase.completeGoogleSignIn(REDIRECT_URI + linkedQuery + stateQuery),
    ).rejects.toThrow(GoogleAccountLinkedError)
    expect(exchangeOAuthCode).not.toHaveBeenCalled()
  })

  it('refuses a callback that is opened a second time', async () => {
    const { completeUseCase } = await startSignIn()
    const callbackUrl = `${REDIRECT_URI}?code=abc&state=expected`
    await completeUseCase.completeGoogleSignIn(callbackUrl)

    await expect(completeUseCase.completeGoogleSignIn(callbackUrl)).rejects.toThrow(
      MissingPendingGoogleSignInError,
    )
  })
})
