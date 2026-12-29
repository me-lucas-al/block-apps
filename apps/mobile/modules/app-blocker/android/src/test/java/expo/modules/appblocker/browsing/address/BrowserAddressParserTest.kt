package expo.modules.appblocker.browsing.address

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

class BrowserAddressParserTest {
  @Test
  fun readsHostAndDecodedParametersWithoutAScheme() {
    val address = BrowserAddressParser.parse("google.com/search?q=v%C3%ADdeo+novo&hl=pt#top")
    assertEquals("google.com", address.host)
    assertEquals("/search", address.path)
    assertEquals(listOf("vídeo novo"), address.queryParameters["q"])
  }

  @Test
  fun removesSchemePortAndTrailingDot() {
    assertEquals("example.com", BrowserAddressParser.parse("HTTPS://Example.com.:8080/a").host)
  }

  @Test
  fun readsTheRootPathWhenTheAddressHasNone() {
    assertEquals("/", BrowserAddressParser.parse("example.com?next=/a").path)
  }

  @Test
  fun keepsMalformedEncodingAsWritten() {
    val address = BrowserAddressParser.parse("google.com/search?q=100%")
    assertEquals(listOf("100%"), address.queryParameters["q"])
  }

  @Test
  fun treatsPlainTextAsATypedSearch() {
    val address = BrowserAddressParser.parse("aposta online")
    assertNull(address.host)
    assertEquals("aposta online", address.typedSearch)
  }
}
