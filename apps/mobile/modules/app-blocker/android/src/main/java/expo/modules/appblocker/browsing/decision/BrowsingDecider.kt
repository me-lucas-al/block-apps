package expo.modules.appblocker.browsing.decision

import expo.modules.appblocker.browsing.address.BrowserAddress
import expo.modules.appblocker.browsing.address.BrowserAddressParser
import expo.modules.appblocker.browsing.adult.AdultHostMatcher
import expo.modules.appblocker.browsing.browser.BrowserProfile
import expo.modules.appblocker.browsing.search.KeywordMatcher
import expo.modules.appblocker.browsing.search.SearchTextReader

object BrowsingDecider {
  fun isBrowserUnsupported(profile: BrowserProfile?, rules: BrowsingRules): Boolean {
    if (profile == null) return rules.hasProtection
    return rules.blocksPrivateBrowsing && !profile.canDetectPrivatePages
  }

  fun decide(page: BrowserPage, rules: BrowsingRules): BrowsingBlockReason? {
    if (rules.blocksPrivateBrowsing && page.isPrivate) return BrowsingBlockReason.PRIVATE_BROWSING

    val address = page.addressText?.let(BrowserAddressParser::parse) ?: return null
    if (rules.blocksAdultContent && isAdult(address)) return BrowsingBlockReason.ADULT_CONTENT
    if (isBlockedSearch(address, rules)) return BrowsingBlockReason.BLOCKED_SEARCH
    return null
  }

  private fun isAdult(address: BrowserAddress): Boolean =
    address.host != null && AdultHostMatcher.isAdult(address.host)

  private fun isBlockedSearch(address: BrowserAddress, rules: BrowsingRules): Boolean {
    val searchText = SearchTextReader.read(address) ?: return false
    return KeywordMatcher.containsAny(searchText, rules.blockedKeywords)
  }
}
