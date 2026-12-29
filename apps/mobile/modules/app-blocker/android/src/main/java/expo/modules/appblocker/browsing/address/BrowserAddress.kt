package expo.modules.appblocker.browsing.address

data class BrowserAddress(
  val host: String?,
  val path: String,
  val queryParameters: Map<String, List<String>>,
  val typedSearch: String?,
)
