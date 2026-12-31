package expo.modules.appblocker.ui

import expo.modules.appblocker.R
import expo.modules.appblocker.browsing.decision.BrowsingBlockReason

object BrowsingBlockTexts {
  fun messageOf(reason: BrowsingBlockReason): Int = when (reason) {
    BrowsingBlockReason.ADULT_CONTENT -> R.string.app_blocker_adult_content_message
    BrowsingBlockReason.BLOCKED_SITE -> R.string.app_blocker_blocked_site_message
    BrowsingBlockReason.BLOCKED_SEARCH -> R.string.app_blocker_blocked_search_message
    BrowsingBlockReason.PRIVATE_BROWSING -> R.string.app_blocker_private_browsing_message
    BrowsingBlockReason.UNSUPPORTED_BROWSER -> R.string.app_blocker_unsupported_browser_message
  }
}
