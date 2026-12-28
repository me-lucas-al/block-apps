import { ADULT_CONTENT_TARGET, isAdultHost, isProtectionOn } from '@block-apps/core'
import type { OpenTabsPort } from '../../ports/browser/OpenTabsPort'
import type { RuleCache } from '../../ports/data/RuleCache'
import { isMainFrameOfRealTab, type NavigationAttempt } from '../navigation/navigationAttempt'
import { readWebHostname } from '../navigation/readWebHostname'

export type AdultSiteNavigationGuardDependencies = {
  readonly ruleCache: RuleCache
  readonly openTabs: Pick<OpenTabsPort, 'redirectToBlockedSitePage'>
}

export class AdultSiteNavigationGuard {
  constructor(private readonly dependencies: AdultSiteNavigationGuardDependencies) {}

  async blockAdultSite(attempt: NavigationAttempt): Promise<void> {
    if (!isMainFrameOfRealTab(attempt)) return

    const hostname = readWebHostname(attempt.url)
    if (!hostname || !isAdultHost(hostname)) return

    const { ruleCache, openTabs } = this.dependencies
    if (!isProtectionOn(ADULT_CONTENT_TARGET, await ruleCache.load())) return

    await openTabs.redirectToBlockedSitePage(attempt.tabId, hostname)
  }
}
