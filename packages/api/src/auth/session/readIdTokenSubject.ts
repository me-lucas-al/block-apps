import { readIdTokenClaims } from './readIdTokenClaims'

export function readIdTokenSubject(idToken: string): string | null {
  const { sub: subject } = readIdTokenClaims(idToken)
  return typeof subject === 'string' && subject ? subject : null
}
