package expo.modules.appblocker.browsing.decision

import expo.modules.appblocker.browsing.browser.SupportedBrowsers
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class BrowsingDeciderTest {
  private val chrome = SupportedBrowsers.find("com.android.chrome")
  private val samsung = SupportedBrowsers.find("com.sec.android.app.sbrowser")
  private val keywordsOnly = BrowsingRules(listOf("aposta"), false, false)
  private val adultContent = BrowsingRules(emptyList(), true, false)
  private val privateBrowsing = BrowsingRules(emptyList(), false, true)

  private fun decide(address: String?, rules: BrowsingRules, isPrivate: Boolean = false) =
    BrowsingDecider.decide(BrowserPage(address, isPrivate), rules)

  @Test
  fun blocksAdultSitesOnlyWhileThatProtectionIsOn() {
    assertEquals(BrowsingBlockReason.ADULT_CONTENT, decide("xvideos.com/a", adultContent))
    assertNull(decide("xvideos.com/a", keywordsOnly))
  }

  @Test
  fun blocksSearchesWithABlockedKeyword() {
    val blocked = BrowsingBlockReason.BLOCKED_SEARCH
    assertEquals(blocked, decide("google.com.br/search?q=aposta+gratis", keywordsOnly))
    assertEquals(blocked, decide("aposta gratis", keywordsOnly))
    assertNull(decide("example.com/?q=aposta", keywordsOnly))
  }

  @Test
  fun blocksPrivatePagesEvenWithoutAnAddress() {
    assertEquals(BrowsingBlockReason.PRIVATE_BROWSING, decide(null, privateBrowsing, true))
    assertNull(decide(null, adultContent, true))
  }

  @Test
  fun blocksConfiguredSitesAndSubdomains() {
    val sitesOnly = BrowsingRules(emptyList(), false, false, listOf("instagram.com"))
    assertEquals(BrowsingBlockReason.BLOCKED_SITE, decide("https://www.instagram.com/reels", sitesOnly))
    assertEquals(BrowsingBlockReason.BLOCKED_SITE, decide("instagram.com", sitesOnly))
    assertNull(decide("example.com", sitesOnly))
  }

  @Test
  fun blocksBrowsersWhereAProtectionCannotBeApplied() {
    assertTrue(BrowsingDecider.isBrowserUnsupported(null, adultContent))
    assertTrue(BrowsingDecider.isBrowserUnsupported(samsung, privateBrowsing))
    assertFalse(BrowsingDecider.isBrowserUnsupported(samsung, adultContent))
    assertFalse(BrowsingDecider.isBrowserUnsupported(chrome, privateBrowsing))
    assertFalse(BrowsingDecider.isBrowserUnsupported(null, keywordsOnly))
  }
}
