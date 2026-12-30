import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import type { PublicLinks } from '../../../adapters/readPublicLinks'
import type { PublicRouteName } from '../../../routing/routes'
import { PublicPage } from '../PublicPage'

const NO_LINKS: PublicLinks = { supportEmail: null, stores: [] }

function renderPublicPage(routeName: PublicRouteName, publicLinks = NO_LINKS): string {
  return renderToStaticMarkup(<PublicPage routeName={routeName} publicLinks={publicLinks} />)
}

describe('PublicPage', () => {
  it.each([
    ['home', 'Seu celular, com hora para abrir'],
    ['privacy', 'Política de privacidade'],
    ['terms', 'Termos de uso'],
    ['accountDeletion', 'Como excluir a conta'],
    ['accountDeleted', 'Conta excluída'],
    ['notFound', 'Página não encontrada'],
  ] as const)('shows %s without any configuration', (routeName, expectedText) => {
    const markup = renderPublicPage(routeName)

    expect(markup).toContain(expectedText)
    expect(markup).not.toContain('mailto:')
  })

  it('describes the example phone to screen readers', () => {
    expect(renderPublicPage('home')).toContain('Instagram livre até as 13h e os outros apps bloqueados')
  })

  it('shows the store links only when they exist', () => {
    const stores = [{ storeName: 'Google Play', url: 'https://play.test/app' }]

    expect(renderPublicPage('home')).not.toContain('aria-label="Lojas"')
    expect(renderPublicPage('home', { ...NO_LINKS, stores })).toContain('href="https://play.test/app"')
  })

  it.each(['privacy', 'terms', 'accountDeletion'] as const)('offers the support e-mail on %s', (routeName) => {
    const publicLinks = { ...NO_LINKS, supportEmail: 'suporte@example.com' }

    expect(renderPublicPage(routeName, publicLinks)).toContain('mailto:suporte@example.com')
  })

  it.each([
    ['privacy', '2026-12-29'],
    ['terms', '2026-12-28'],
  ] as const)('dates the document %s', (routeName, effectiveDate) => {
    expect(renderPublicPage(routeName)).toContain(`dateTime="${effectiveDate}"`)
  })

  it('names who is responsible for the data', () => {
    expect(renderPublicPage('privacy')).toContain('responsável pelos dados pessoais')
  })

  it('leads to the deletion in the account settings', () => {
    expect(renderPublicPage('accountDeletion')).toContain('href="/conta/configuracoes"')
  })

  it('finds the deletion inside the account menu of the app and of the extension', () => {
    const markup = renderPublicPage('accountDeletion')

    expect(markup).toContain('Abra “Conta” e toque em “Excluir conta”')
    expect(markup).toContain('abra “Conta” e clique em “Excluir conta”')
  })

  it('discloses the reading of the touched element in browsers', () => {
    expect(renderPublicPage('privacy')).toContain('item em que você toca')
  })
})
