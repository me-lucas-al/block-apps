import { readOAuthCallback, type Authenticator } from '@block-apps/api'
import type { PendingGoogleSignInStore } from '../../ports/PendingGoogleSignInStore'
import { GoogleAccountLinkedError } from './GoogleAccountLinkedError'
import { isLinkedAccountCallback } from './isLinkedAccountCallback'
import { MissingPendingGoogleSignInError } from './MissingPendingGoogleSignInError'

export type CompleteGoogleSignInDependencies = {
  readonly authenticator: Pick<Authenticator, 'exchangeOAuthCode'>
  readonly pendingSignInStore: PendingGoogleSignInStore
  readonly redirectUri: string
}

export class CompleteGoogleSignInUseCase {
  constructor(private readonly dependencies: CompleteGoogleSignInDependencies) {}

  async completeGoogleSignIn(callbackUrl: string): Promise<void> {
    const { authenticator, pendingSignInStore, redirectUri } = this.dependencies
    const pendingSignIn = pendingSignInStore.takePendingSignIn()
    if (!pendingSignIn) throw new MissingPendingGoogleSignInError()
    if (isLinkedAccountCallback(callbackUrl)) throw new GoogleAccountLinkedError()
    const code = readOAuthCallback(callbackUrl, pendingSignIn.state)
    await authenticator.exchangeOAuthCode({ code, verifier: pendingSignIn.verifier, redirectUri })
  }
}
