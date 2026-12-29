import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { BlockedPage } from '../BlockedPage'

function renderBlockedPage(blockedSite: string | null, blockedKeyword: string | null): string {
  return renderToStaticMarkup(
    <BlockedPage blockedSite={blockedSite} blockedKeyword={blockedKeyword} onLeave={() => {}} />,
  )
}

describe('BlockedPage', () => {
  it('names the blocked site and offers a way out', () => {
    const markup = renderBlockedPage('example.com', null)

    expect(markup).toContain('example.com está bloqueado agora')
    expect(markup).toContain('Sair desta página')
  })

  it('names the blocked search', () => {
    expect(renderBlockedPage(null, 'apostas')).toContain('A busca por “apostas” está bloqueada')
  })

  it('still explains the block without an address', () => {
    expect(renderBlockedPage(null, null)).toContain('Este site está bloqueado agora')
  })
})
