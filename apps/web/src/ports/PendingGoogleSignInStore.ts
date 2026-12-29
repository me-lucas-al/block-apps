export type PendingGoogleSignIn = {
  readonly verifier: string
  readonly state: string
}

export interface PendingGoogleSignInStore {
  savePendingSignIn(pendingSignIn: PendingGoogleSignIn): void
  takePendingSignIn(): PendingGoogleSignIn | null
}
