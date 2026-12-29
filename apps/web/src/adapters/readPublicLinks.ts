export type StoreLink = {
  readonly storeName: string
  readonly url: string
}

export type PublicLinks = {
  readonly supportEmail: string | null
  readonly stores: readonly StoreLink[]
}

function listConfiguredStores(): StoreLink[] {
  const storeUrls: ReadonlyArray<readonly [string, string | undefined]> = [
    ['Google Play', import.meta.env.VITE_PLAY_STORE_URL],
    ['Chrome Web Store', import.meta.env.VITE_CHROME_STORE_URL],
    ['Microsoft Edge Add-ons', import.meta.env.VITE_EDGE_STORE_URL],
    ['Firefox Add-ons', import.meta.env.VITE_FIREFOX_STORE_URL],
  ]
  return storeUrls.flatMap(([storeName, url]) => (url ? [{ storeName, url }] : []))
}

export function readPublicLinks(): PublicLinks {
  return {
    supportEmail: import.meta.env.VITE_SUPPORT_EMAIL || null,
    stores: listConfiguredStores(),
  }
}
