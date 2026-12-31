import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import {
  CHROME_EXTENSION_DOWNLOAD_PATH,
  ChromeExtensionInstallCard,
} from '../ChromeExtensionInstallCard'

describe('ChromeExtensionInstallCard', () => {
  it('offers direct zip download and chrome://extensions steps when store URL is absent', () => {
    const markup = renderToStaticMarkup(<ChromeExtensionInstallCard chromeStoreUrl={null} />)

    expect(markup).toContain(`href="${CHROME_EXTENSION_DOWNLOAD_PATH}"`)
    expect(markup).toContain('chrome://extensions')
    expect(markup).toContain('Carregar sem compactação')
  })

  it('links to Chrome Web Store when store URL is configured', () => {
    const storeUrl = 'https://chromewebstore.google.com/detail/block-apps/example'
    const markup = renderToStaticMarkup(<ChromeExtensionInstallCard chromeStoreUrl={storeUrl} />)

    expect(markup).toContain(`href="${storeUrl}"`)
    expect(markup).toContain('Chrome Web Store')
    expect(markup).not.toContain(CHROME_EXTENSION_DOWNLOAD_PATH)
  })
})
