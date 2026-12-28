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
    if (!pageReader.isOnScreen(packageName)) return
    val profile = SupportedBrowsers.find(packageName)
    if (BrowsingDecider.isBrowserUnsupported(profile, rules)) {
      blocker.block(packageName, BrowsingBlockReason.UNSUPPORTED_BROWSER)
      return
    }
    val page = profile?.let(pageReader::read) ?: return
    val reason = BrowsingDecider.decide(page, rules) ?: return
    blocker.block(packageName, reason)
  }

  fun inspectClick(packageName: String, clickedLabel: String) {
    if (!PrivateTabLabel.isPresentIn(clickedLabel)) return
    val rules = readRulesFor(packageName) ?: return
    if (rules.blocksPrivateBrowsing) blocker.block(packageName, BrowsingBlockReason.PRIVATE_BROWSING)
  }

  private fun readRulesFor(packageName: String): BrowsingRules? {
    val rules = BrowsingRulesReader.read(store.load(), WeekMoment.from(Calendar.getInstance()))
    if (rules.isEmpty || !installedBrowsers.contains(packageName)) return null
    return rules
  }
}
