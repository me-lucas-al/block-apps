import type { Authenticator } from '@block-apps/api'
import type { PendingGoogleSignInStore } from '../../ports/PendingGoogleSignInStore'

export type StartGoogleSignInDependencies = {
  readonly authenticator: Pick<Authenticator, 'beginGoogleSignIn'>
  readonly pendingSignInStore: PendingGoogleSignInStore
  readonly redirectUri: string
  readonly openAuthorizePage: (authorizeUrl: string) => void
}

export class StartGoogleSignInUseCase {
  constructor(private readonly dependencies: StartGoogleSignInDependencies) {}

  async startGoogleSignIn(): Promise<void> {
    const { authenticator, pendingSignInStore, redirectUri, openAuthorizePage } = this.dependencies
    const { url, verifier, state } = await authenticator.beginGoogleSignIn(redirectUri)
    pendingSignInStore.savePendingSignIn({ verifier, state })
    openAuthorizePage(url)
  }
}
