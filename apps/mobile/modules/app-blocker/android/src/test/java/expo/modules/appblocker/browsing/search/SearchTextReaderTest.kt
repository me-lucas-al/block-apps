package expo.modules.appblocker.browsing.search

import expo.modules.appblocker.browsing.address.BrowserAddressParser
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

class SearchTextReaderTest {
  private fun read(addressText: String) = SearchTextReader.read(BrowserAddressParser.parse(addressText))

  @Test
  fun readsTheTextOfSearchPages() {
    listOf(
      "google.com.br/search?q=a",
      "duckduckgo.com/?q=a",
      "br.search.yahoo.com/search?p=a",
      "m.youtube.com/results?search_query=a",
      "yandex.com.tr/search/?text=a",
    ).forEach { assertEquals(it, "a", read(it)) }
  }

  @Test
  fun ignoresOtherPagesOfTheSameCompanies() {
    listOf("maps.google.com/maps?q=a", "translate.google.com/?q=a", "youtube.com/watch?q=a")
      .forEach { assertNull(it, read(it)) }
  }
}
