package expo.modules.appblocker.browsing.search

object SearchEngines {
  val QUERY_PARAMETERS_BY_HOST = mapOf(
    "google." to listOf("q"),
    "bing.com" to listOf("q"),
    "duckduckgo.com" to listOf("q"),
    "search.yahoo.com" to listOf("p", "q"),
    "search.brave.com" to listOf("q"),
    "ecosia.org" to listOf("q"),
    "youtube.com" to listOf("search_query", "q"),
    "yandex." to listOf("text"),
    "startpage.com" to listOf("query", "q"),
    "qwant.com" to listOf("q"),
    "baidu.com" to listOf("wd", "word"),
  )
}
