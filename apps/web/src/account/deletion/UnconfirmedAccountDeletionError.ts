export class UnconfirmedAccountDeletionError extends Error {
  constructor(cause: unknown) {
    super('The account deletion could not be confirmed', { cause })
    this.name = 'UnconfirmedAccountDeletionError'
  }
}
