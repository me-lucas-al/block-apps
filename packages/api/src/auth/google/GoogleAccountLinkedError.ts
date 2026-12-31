export const GOOGLE_ACCOUNT_LINKED_NOTICE =
  'Seu login do Google foi ligado à conta que você já tinha com este e-mail. Entre com o Google mais uma vez.'

export class GoogleAccountLinkedError extends Error {
  constructor(message: string = GOOGLE_ACCOUNT_LINKED_NOTICE) {
    super(message)
    this.name = 'GoogleAccountLinkedError'
  }
}
