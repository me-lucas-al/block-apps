const LINKED_ACCOUNT_MARKER = 'GOOGLE_ACCOUNT_LINKED_PLEASE_SIGN_IN'

export function isLinkedAccountCallback(callbackUrl: string): boolean {
  const providerErrorDescription = new URL(callbackUrl).searchParams.get('error_description')
  return providerErrorDescription?.includes(LINKED_ACCOUNT_MARKER) ?? false
}
