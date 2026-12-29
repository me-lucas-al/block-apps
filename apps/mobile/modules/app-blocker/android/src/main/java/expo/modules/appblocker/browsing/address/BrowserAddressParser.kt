package expo.modules.appblocker.browsing.address

import java.net.URLDecoder

object BrowserAddressParser {
  private val SCHEME = Regex("^[a-z][a-z0-9+.-]*://", RegexOption.IGNORE_CASE)
  private val HOST_END = charArrayOf('/', '?', '#')
  private val QUERY_START = charArrayOf('?', '#')

  fun parse(addressText: String): BrowserAddress {
    val address = addressText.trim().replace(SCHEME, "")
    val host = address.substringBeforeAny(HOST_END).substringBefore(':').lowercase()
    if (!looksLikeHost(host)) return BrowserAddress(null, "/", emptyMap(), typedSearch = addressText.trim())
    return BrowserAddress(
      host = host.trimEnd('.'),
      path = readPath(address),
      queryParameters = readQueryParameters(address),
      typedSearch = null,
    )
  }

  private fun looksLikeHost(host: String): Boolean = '.' in host && host.none(Char::isWhitespace)

  private fun readPath(address: String): String =
    "/" + address.substringBeforeAny(QUERY_START).substringAfter('/', "")

  private fun readQueryParameters(address: String): Map<String, List<String>> {
    val query = address.substringBefore('#').substringAfter('?', "")
    if (query.isEmpty()) return emptyMap()
    return query.split('&')
      .groupBy({ decode(it.substringBefore('=')) }, { decode(it.substringAfter('=', "")) })
  }

  private fun decode(encodedText: String): String =
    runCatching { URLDecoder.decode(encodedText, "UTF-8") }.getOrDefault(encodedText)

  private fun String.substringBeforeAny(delimiters: CharArray): String {
    val end = indexOfAny(delimiters)
    return if (end < 0) this else substring(0, end)
  }
}
