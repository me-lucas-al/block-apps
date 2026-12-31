package expo.modules.appblocker.browsing.decision

data class BrowsingRules(
  val blockedKeywords: List<String>,
  val blockedSites: List<String> = emptyList(),
  val blocksAdultContent: Boolean,
  val blocksPrivateBrowsing: Boolean,
) {
  val hasProtection: Boolean
    get() = blocksAdultContent || blocksPrivateBrowsing

  val isEmpty: Boolean
    get() = !hasProtection && blockedKeywords.isEmpty() && blockedSites.isEmpty()
}
