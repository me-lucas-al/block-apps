package expo.modules.appblocker.browsing.decision

data class BrowsingRules(
  val blockedKeywords: List<String>,
  val blocksAdultContent: Boolean,
  val blocksPrivateBrowsing: Boolean,
  val blockedSites: List<String> = emptyList(),
) {
  val hasProtection: Boolean
    get() = blocksAdultContent || blocksPrivateBrowsing

  val isEmpty: Boolean
    get() = !hasProtection && blockedKeywords.isEmpty() && blockedSites.isEmpty()
}
