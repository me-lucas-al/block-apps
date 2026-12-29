package expo.modules.appblocker.browsing.adult

object AdultHostMatcher {
  fun isAdult(host: String): Boolean =
    isListedHostOrSubdomain(host) || hasAdultTopLevelDomain(host) || hasAdultFragment(host)

  private fun isListedHostOrSubdomain(host: String): Boolean =
    AdultHosts.HOSTS.any { host == it || host.endsWith(".$it") }

  private fun hasAdultTopLevelDomain(host: String): Boolean =
    AdultHosts.TOP_LEVEL_DOMAINS.any { host.endsWith(".$it") }

  private fun hasAdultFragment(host: String): Boolean = host.split('.', '-').any(::isAdultWord)

  private fun isAdultWord(word: String): Boolean =
    word !in AdultHosts.ORDINARY_WORDS && AdultHosts.FRAGMENTS.any { it in word }
}
