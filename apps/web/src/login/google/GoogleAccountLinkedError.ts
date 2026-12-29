export class GoogleAccountLinkedError extends Error {
  constructor() {
    super('The Google login was linked to an existing account')
    this.name = 'GoogleAccountLinkedError'
  }
}
