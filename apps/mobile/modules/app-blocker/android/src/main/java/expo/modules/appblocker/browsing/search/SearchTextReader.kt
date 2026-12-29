package expo.modules.appblocker.browsing.search

import expo.modules.appblocker.browsing.address.BrowserAddress

object SearchTextReader {
  fun read(address: BrowserAddress): String? {
    if (address.typedSearch != null) return address.typedSearch
    val host = address.host ?: return null
    val searchEngine = findSearchEngine(host, address.path) ?: return null
    val searchTexts = searchEngine.queryParameters.flatMap { address.queryParameters[it].orEmpty() }
    return searchTexts.joinToString(" ").ifBlank { null }
  }

  private fun findSearchEngine(host: String, path: String): SearchEngine? =
    SearchEngines.ALL.firstOrNull {
      it.hostPattern.containsMatchIn(host) && it.pathPattern.containsMatchIn(path)
    }
}
