package expo.modules.appblocker.browsing.search

object SearchEngines {
  val ALL = listOf(
    SearchEngine(
      hostPattern = Regex("""^([a-z0-9-]+\.)?google\.[a-z]{2,3}(\.[a-z]{2})?$"""),
      pathPattern = Regex("""^/search/?$"""),
      queryParameters = listOf("q"),
    ),
    SearchEngine(
      hostPattern = Regex("""^([a-z0-9-]+\.)?bing\.com$"""),
      pathPattern = Regex("""^(/(images|videos|news|maps))?/search/?$"""),
      queryParameters = listOf("q"),
    ),
    SearchEngine(
      hostPattern = Regex("""^(www\.|html\.|lite\.)?duckduckgo\.com$"""),
      pathPattern = Regex("""^/"""),
      queryParameters = listOf("q"),
    ),
    SearchEngine(
      hostPattern = Regex("""^([a-z-]+\.)?search\.yahoo\.com$"""),
      pathPattern = Regex("""^/search(/|$)"""),
      queryParameters = listOf("p", "q"),
    ),
    SearchEngine(
      hostPattern = Regex("""^search\.brave\.com$"""),
      pathPattern = Regex("""^/(search|images|videos|news)/?$"""),
      queryParameters = listOf("q"),
    ),
    SearchEngine(
      hostPattern = Regex("""^(www\.)?ecosia\.org$"""),
      pathPattern = Regex("""^/(search|images|videos|news)/?$"""),
      queryParameters = listOf("q"),
    ),
    SearchEngine(
      hostPattern = Regex("""^(www\.|m\.|music\.)?youtube\.com$"""),
      pathPattern = Regex("""^/(results|search)/?$"""),
      queryParameters = listOf("search_query", "q"),
    ),
    SearchEngine(
      hostPattern = Regex("""^(www\.)?yandex\.[a-z]{2,3}(\.[a-z]{2})?$"""),
      pathPattern = Regex("""^/(search|images|video)(/|$)"""),
      queryParameters = listOf("text"),
    ),
    SearchEngine(
      hostPattern = Regex("""^(www\.)?startpage\.com$"""),
      pathPattern = Regex("""^/(sp/)?search/?$"""),
      queryParameters = listOf("query", "q"),
    ),
    SearchEngine(
      hostPattern = Regex("""^(www\.)?qwant\.com$"""),
      pathPattern = Regex("""^/"""),
      queryParameters = listOf("q"),
    ),
    SearchEngine(
      hostPattern = Regex("""^(www\.|m\.)?baidu\.com$"""),
      pathPattern = Regex("""^/s/?$"""),
      queryParameters = listOf("wd", "word"),
    ),
  )
}
