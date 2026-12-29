import { describe, expect, it } from 'vitest'
import { findAccountRedirect } from '../findAccountRedirect'

describe('findAccountRedirect', () => {
  it.each(['account', 'rules'] as const)('asks a visitor to sign in before opening %s', (routeName) => {
    expect(findAccountRedirect(routeName, false)).toBe('/entrar')
    expect(findAccountRedirect(routeName, true)).toBeNull()
  })

  it.each(['signIn', 'signUp', 'googleCallback'] as const)(
    'takes a signed in user from %s to the account',
    (routeName) => {
      expect(findAccountRedirect(routeName, true)).toBe('/conta')
    },
  )

  it('stays on the page when it matches the session', () => {
    expect(findAccountRedirect('account', true)).toBeNull()
    expect(findAccountRedirect('signIn', false)).toBeNull()
    expect(findAccountRedirect('googleCallback', false)).toBeNull()
  })
})
