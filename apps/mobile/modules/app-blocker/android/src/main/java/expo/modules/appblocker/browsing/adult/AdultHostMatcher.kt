package expo.modules.appblocker.browsing.adult

object AdultHostMatcher {
  fun isAdult(host: String): Boolean =
    isListedHostOrSubdomain(host) || hasAdultTopLevelDomain(host) || hasAdultFragment(host)

  private fun isListedHostOrSubdomain(host: String): Boolean =
    AdultHosts.HOSTS.any { host == it || host.endsWith(".$it") }

  private fun hasAdultTopLevelDomain(host: String): Boolean =
    AdultHosts.TOP_LEVEL_DOMAINS.any { host.endsWith(".$it") }

  private fun hasAdultFragment(host: String): Boolean {
    val suspiciousText = removeOrdinaryWords(host)
    return AdultHosts.FRAGMENTS.any { it in suspiciousText }
  }

  private fun removeOrdinaryWords(host: String): String =
    AdultHosts.ORDINARY_WORDS.fold(host) { remainingHost, ordinaryWord ->
      remainingHost.replace(ordinaryWord, " ")
    }
}
