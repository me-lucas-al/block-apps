package expo.modules.appblocker.browsing.screen

import expo.modules.appblocker.browsing.browser.PrivateTabLabel
import expo.modules.appblocker.browsing.browser.SupportedBrowsers
import expo.modules.appblocker.browsing.decision.BrowsingBlockReason
import expo.modules.appblocker.browsing.decision.BrowsingDecider
import expo.modules.appblocker.browsing.decision.BrowsingRules
import expo.modules.appblocker.browsing.decision.BrowsingRulesReader
import expo.modules.appblocker.rules.model.WeekMoment
import expo.modules.appblocker.rules.storage.RuleStore
import expo.modules.appblocker.system.InstalledBrowsers
import java.util.Calendar

class BrowsingGuard(
  private val store: RuleStore,
  private val installedBrowsers: InstalledBrowsers,
  private val pageReader: BrowserPageReader,
  private val blocker: BrowsingBlocker,
) {
  fun inspectScreen(packageName: String) {
    val rules = readRulesFor(packageName) ?: return
    val screen = pageReader.findScreenOf(packageName) ?: return
    val profile = SupportedBrowsers.find(packageName)
    if (BrowsingDecider.isBrowserUnsupported(profile, rules)) {
      block(packageName, BrowsingBlockReason.UNSUPPORTED_BROWSER)
      return
    }
    if (profile == null) return
    val reason = BrowsingDecider.decide(pageReader.read(screen, profile), rules) ?: return
    block(packageName, reason)
  }

  fun inspectClick(packageName: String, readClickedLabel: () -> String) {
    val rules = readRulesFor(packageName) ?: return
    if (!rules.blocksPrivateBrowsing) return
    if (!PrivateTabLabel.isPresentIn(readClickedLabel())) return
    block(packageName, BrowsingBlockReason.PRIVATE_BROWSING)
  }

  fun cancelScheduledInspection() = blocker.cancelScheduledInspection()

  private fun block(packageName: String, reason: BrowsingBlockReason) =
    blocker.block(packageName, reason, inspectAgain = { inspectScreen(packageName) })

  private fun readRulesFor(packageName: String): BrowsingRules? {
    if (!installedBrowsers.contains(packageName)) return null
    val rules = BrowsingRulesReader.read(store.load(), WeekMoment.from(Calendar.getInstance()))
    return rules.takeUnless { it.isEmpty }
  }
}
