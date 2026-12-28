package expo.modules.appblocker.browsing.search

import expo.modules.appblocker.browsing.address.BrowserAddress

object SearchTextReader {
  fun read(address: BrowserAddress): String? {
    if (address.typedSearch != null) return address.typedSearch
    val host = address.host ?: return null
    val parameterNames = findParameterNames(host) ?: return null
    val searchTexts = parameterNames.flatMap { address.queryParameters[it].orEmpty() }
    return searchTexts.joinToString(" ").ifBlank { null }
  }

  private fun findParameterNames(host: String): List<String>? =
    SearchEngines.QUERY_PARAMETERS_BY_HOST.entries
      .firstOrNull { (hostFragment, _) -> belongsTo(host, hostFragment) }
      ?.value

  private fun belongsTo(host: String, hostFragment: String): Boolean =
    ".${hostFragment.trimEnd('.')}." in ".$host."
}
