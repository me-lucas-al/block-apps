import type { TabRedirectPort } from '../../ports/browser/TabRedirectPort'
import type { RuleCache } from '../../ports/data/RuleCache'
import { isMainFrameOfRealTab, type NavigationAttempt } from '../navigation/navigationAttempt'
import { findBlockingKeyword } from './findBlockingKeyword'

export type SearchNavigationGuardDependencies = {
  readonly ruleCache: RuleCache
  readonly tabRedirect: TabRedirectPort
  readonly now: () => Date
}

export class SearchNavigationGuard {
  constructor(private readonly dependencies: SearchNavigationGuardDependencies) {}

  async blockForbiddenSearch(attempt: NavigationAttempt): Promise<void> {
    if (!isMainFrameOfRealTab(attempt)) return

    const { ruleCache, tabRedirect, now } = this.dependencies
    const blockingKeyword = findBlockingKeyword(attempt.url, await ruleCache.load(), now())
    if (!blockingKeyword) return

    await tabRedirect.redirectToBlockedKeywordPage(attempt.tabId, blockingKeyword)
  }
}
