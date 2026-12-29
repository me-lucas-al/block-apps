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
    ['home', 'O resto da semana fica bloqueado'],
    ['privacy', 'Política de privacidade'],
    ['terms', 'Termos de uso'],
    ['accountDeletion', 'Como excluir a conta'],
    ['notFound', 'Página não encontrada'],
  ] as const)('shows %s without any configuration', (routeName, expectedText) => {
    const markup = renderPublicPage(routeName)

    expect(markup).toContain(expectedText)
    expect(markup).not.toContain('mailto:')
  })

  it('shows the store links only when they exist', () => {
    const stores = [{ storeName: 'Google Play', url: 'https://play.test/app' }]

    expect(renderPublicPage('home')).not.toContain('Instale')
    expect(renderPublicPage('home', { ...NO_LINKS, stores })).toContain('href="https://play.test/app"')
  })

  it.each(['privacy', 'terms', 'accountDeletion'] as const)('offers the support e-mail on %s', (routeName) => {
    const publicLinks = { ...NO_LINKS, supportEmail: 'suporte@example.com' }

    expect(renderPublicPage(routeName, publicLinks)).toContain('mailto:suporte@example.com')
  })

  it.each(['privacy', 'terms'] as const)('dates the document %s', (routeName) => {
    expect(renderPublicPage(routeName)).toContain('dateTime="2026-12-28"')
  })
})
