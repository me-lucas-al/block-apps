import { describe, expect, it } from 'vitest'
import { isAccountRoute, readRouteName } from '../routes'

describe('readRouteName', () => {
  it.each([
    ['/', 'home'],
    ['/privacidade', 'privacy'],
    ['/termos', 'terms'],
    ['/excluir-conta', 'accountDeletion'],
    ['/entrar', 'signIn'],
    ['/criar-conta', 'signUp'],
    ['/entrar/google', 'googleCallback'],
    ['/conta', 'account'],
    ['/conta/regras', 'rules'],
    ['/conta/aparelhos', 'accountDevices'],
    ['/conta/configuracoes', 'accountSettings'],
    ['/conta-excluida', 'accountDeleted'],
  ])('opens %s as %s', (pathname, routeName) => {
    expect(readRouteName(pathname)).toBe(routeName)
  })

  it('ignores a trailing slash', () => {
    expect(readRouteName('/termos/')).toBe('terms')
  })

  it.each(['/inexistente', '/entrar/outro', '/constructor'])('does not know %s', (pathname) => {
    expect(readRouteName(pathname)).toBe('notFound')
  })
})

describe('isAccountRoute', () => {
  it('separates the public pages from the account area', () => {
    expect(isAccountRoute('googleCallback')).toBe(true)
    expect(isAccountRoute('accountDevices')).toBe(true)
    expect(isAccountRoute('accountDeleted')).toBe(false)
    expect(isAccountRoute('privacy')).toBe(false)
    expect(isAccountRoute('notFound')).toBe(false)
  })
})
