export class AccountEmailMismatchError extends Error {
  constructor() {
    super('The typed e-mail does not belong to the signed in account')
    this.name = 'AccountEmailMismatchError'
  }
}
