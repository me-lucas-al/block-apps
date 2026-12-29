import { describe, expect, it } from 'vitest'
import { isGoogleOnlyIdToken } from '../../src/auth/session/isGoogleOnlyIdToken'

function buildToken(claims: object): string {
  return `header.${btoa(JSON.stringify(claims))}.signature`
}

describe('isGoogleOnlyIdToken', () => {
  it.each(['Google_104', 'google_104'])('recognizes the federated user %s', (username) => {
    expect(isGoogleOnlyIdToken(buildToken({ 'cognito:username': username }))).toBe(true)
  })

  it('keeps the password of an account that was linked to Google', () => {
    const claims = {
      'cognito:username': '33333333-3333-4333-8333-333333333333',
      identities: [{ providerName: 'Google', userId: '104' }],
    }
    expect(isGoogleOnlyIdToken(buildToken(claims))).toBe(false)
  })

  it.each(['not-a-token', buildToken({}), 'a.bnVsbA.c'])('assumes a password for %s', (idToken) => {
    expect(isGoogleOnlyIdToken(idToken)).toBe(false)
  })
})
