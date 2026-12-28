package expo.modules.appblocker.browsing.search

import java.text.Normalizer

object KeywordMatcher {
  private val ACCENTS = Regex("[\\u0300-\\u036f]")
  private val SEPARATORS = Regex("[^\\p{L}\\p{N}\\p{M}]+")

  fun containsAny(searchText: String, keywords: List<String>): Boolean {
    val paddedSearch = " ${normalize(searchText)} "
    return keywords.map(::normalize).any { it.isNotEmpty() && " $it " in paddedSearch }
  }

  private fun normalize(text: String): String =
    Normalizer.normalize(text, Normalizer.Form.NFD)
      .replace(ACCENTS, "")
      .lowercase()
      .replace(SEPARATORS, " ")
      .trim()
}
