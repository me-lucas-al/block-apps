import { readIdTokenClaims } from './readIdTokenClaims'

const GOOGLE_USERNAME_PREFIX = 'google_'

export function isGoogleOnlyIdToken(idToken: string): boolean {
  const username = readIdTokenClaims(idToken)['cognito:username']
  return typeof username === 'string' && username.toLowerCase().startsWith(GOOGLE_USERNAME_PREFIX)
}
