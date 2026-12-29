import type { OpenTab } from '../ports/browser/OpenTabsPort'
import { readWebHostname } from './navigation/readWebHostname'

export type TabOnBlockedSite = {
  readonly tabId: number
  readonly blockedHost: string
}

function isSameSiteOrSubdomain(hostname: string, blockedHost: string): boolean {
  return hostname === blockedHost || hostname.endsWith(`.${blockedHost}`)
}

export function findTabsOnBlockedSites(
  openTabs: readonly OpenTab[],
  blockedHosts: readonly string[],
): TabOnBlockedSite[] {
  const tabsOnBlockedSites: TabOnBlockedSite[] = []
  for (const tab of openTabs) {
    const hostname = readWebHostname(tab.url)
    if (!hostname) continue
    const blockedHost = blockedHosts.find((host) => isSameSiteOrSubdomain(hostname, host))
    if (blockedHost) tabsOnBlockedSites.push({ tabId: tab.id, blockedHost })
  }
  return tabsOnBlockedSites
}
