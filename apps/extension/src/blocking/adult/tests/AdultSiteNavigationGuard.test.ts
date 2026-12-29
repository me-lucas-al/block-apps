import { ADULT_CONTENT_TARGET, type BlockRule, buildProtectionRule } from '@block-apps/core'
import { describe, expect, it, vi } from 'vitest'
import { AdultSiteNavigationGuard } from '../AdultSiteNavigationGuard'

const adultRule: BlockRule = { id: 'adult', ...buildProtectionRule(ADULT_CONTENT_TARGET) }
const adultNavigation = { tabId: 7, frameId: 0, url: 'https://www.meuporno.net/video' }

async function guardNavigation(navigation = adultNavigation, rules = [adultRule]) {
  const redirectToBlockedSitePage = vi.fn(async () => {})
  const guard = new AdultSiteNavigationGuard({
    ruleCache: { load: async () => rules, save: async () => {} },
    openTabs: { redirectToBlockedSitePage },
  })
  await guard.blockAdultSite(navigation)
  return redirectToBlockedSitePage
}

describe('AdultSiteNavigationGuard', () => {
  it('redirects a tab that opens an adult site', async () => {
    expect(await guardNavigation()).toHaveBeenCalledWith(7, 'www.meuporno.net')
  })

  it('allows adult sites while the protection is off', async () => {
    expect(await guardNavigation(adultNavigation, [])).not.toHaveBeenCalled()
  })

  it.each([
    { ...adultNavigation, url: 'https://example.com' },
    { ...adultNavigation, frameId: 3 },
    { ...adultNavigation, tabId: -1 },
    { ...adultNavigation, url: 'not a url' },
  ])('ignores %j', async (navigation) => {
    expect(await guardNavigation(navigation)).not.toHaveBeenCalled()
  })
})
