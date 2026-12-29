package expo.modules.appblocker.browsing.adult

import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class AdultHostMatcherTest {
  @Test
  fun matchesListedHostsSubdomainsAndAdultDomains() {
    listOf("xvideos.com", "m.cam4.com", "example.xxx", "meuporno.net", "pornic.xvideos.com", "pornichub.com", "quitpornhub.com")
      .forEach { assertTrue(it, AdultHostMatcher.isAdult(it)) }
  }

  @Test
  fun allowsOrdinaryHosts() {
    listOf("google.com", "sussex.ac.uk", "notcam4.com", "www.pornic.fr", "ville-pornichet.fr", "quitporn.org")
      .forEach { assertFalse(it, AdultHostMatcher.isAdult(it)) }
  }
}
