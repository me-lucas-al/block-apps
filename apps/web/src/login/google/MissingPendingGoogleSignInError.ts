export class MissingPendingGoogleSignInError extends Error {
  constructor() {
    super('No Google sign in was started in this tab')
    this.name = 'MissingPendingGoogleSignInError'
  }
}
