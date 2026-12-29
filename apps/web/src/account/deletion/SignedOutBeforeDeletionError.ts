export class SignedOutBeforeDeletionError extends Error {
  constructor() {
    super('The session ended before the account deletion was requested')
    this.name = 'SignedOutBeforeDeletionError'
  }
}
