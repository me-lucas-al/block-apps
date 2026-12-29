package expo.modules.appblocker.browsing.search

import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class KeywordMatcherTest {
  @Test
  fun ignoresAccentsCaseAndPunctuation() {
    assertTrue(KeywordMatcher.containsAny("VÍDEOS-de sexo", listOf("videos de sexo")))
  }

  @Test
  fun matchesOnlyWholeWords() {
    assertFalse(KeywordMatcher.containsAny("apostar", listOf("aposta")))
  }

  @Test
  fun ignoresEmptyKeywords() {
    assertFalse(KeywordMatcher.containsAny("receita", listOf("")))
  }
}
