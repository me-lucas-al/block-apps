package expo.modules.appblocker.browsing.decision

import expo.modules.appblocker.browsing.adult.AdultSearchKeywords
import expo.modules.appblocker.rules.evaluation.RuleEvaluator
import expo.modules.appblocker.rules.model.NativeRule
import expo.modules.appblocker.rules.model.RuleTargetType
import expo.modules.appblocker.rules.model.WeekMoment

object BrowsingRulesReader {
  const val ADULT_CONTENT_TARGET = "adult-content"
  const val PRIVATE_BROWSING_TARGET = "private-browsing"

  fun read(rules: List<NativeRule>, now: WeekMoment): BrowsingRules {
    val rulesInForce = rules.filter { RuleEvaluator.isBlocked(it, now.dayOfWeek, now.minuteOfDay) }
    val protections = targetsOf(RuleTargetType.PROTECTION, rulesInForce)
    val chosenKeywords = targetsOf(RuleTargetType.KEYWORD, rulesInForce)
    val chosenSites = targetsOf(RuleTargetType.SITE, rulesInForce)
    val blocksAdultContent = ADULT_CONTENT_TARGET in protections
    val adultKeywords = if (blocksAdultContent) AdultSearchKeywords.KEYWORDS else emptyList()
    return BrowsingRules(
      blockedKeywords = chosenKeywords + adultKeywords,
      blockedSites = chosenSites,
      blocksAdultContent = blocksAdultContent,
      blocksPrivateBrowsing = PRIVATE_BROWSING_TARGET in protections,
    )
  }

  private fun targetsOf(targetType: String, rules: List<NativeRule>): List<String> =
    rules.filter { it.targetType == targetType }.map { it.target }
}
