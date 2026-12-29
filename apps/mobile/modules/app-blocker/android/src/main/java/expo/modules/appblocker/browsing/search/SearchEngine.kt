package expo.modules.appblocker.browsing.search

data class SearchEngine(
  val hostPattern: Regex,
  val pathPattern: Regex,
  val queryParameters: List<String>,
)
