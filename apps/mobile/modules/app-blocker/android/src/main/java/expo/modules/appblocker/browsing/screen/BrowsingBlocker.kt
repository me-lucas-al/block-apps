package expo.modules.appblocker.browsing.screen

import android.accessibilityservice.AccessibilityService
import android.content.Intent
import android.net.Uri
import android.os.SystemClock
import expo.modules.appblocker.browsing.decision.BrowsingBlockReason
import expo.modules.appblocker.ui.BlockActivity

class BrowsingBlocker(private val service: AccessibilityService) {
  private var lastBlockAtMillis = -MINIMUM_INTERVAL_MILLIS

  fun block(browserPackage: String, reason: BrowsingBlockReason) {
    val now = SystemClock.elapsedRealtime()
    if (now - lastBlockAtMillis < MINIMUM_INTERVAL_MILLIS) return
    lastBlockAtMillis = now

    if (reason == BrowsingBlockReason.UNSUPPORTED_BROWSER) {
      service.performGlobalAction(AccessibilityService.GLOBAL_ACTION_HOME)
    } else {
      replaceForbiddenTabWithBlankTab(browserPackage)
    }
    service.startActivity(BlockActivity.createBrowsingIntent(service, reason))
  }

  private fun replaceForbiddenTabWithBlankTab(browserPackage: String) {
    val blankTab = Intent(Intent.ACTION_VIEW, Uri.parse(BLANK_PAGE))
      .setPackage(browserPackage)
      .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
    runCatching { service.startActivity(blankTab) }
      .onFailure { service.performGlobalAction(AccessibilityService.GLOBAL_ACTION_HOME) }
  }

  private companion object {
    const val BLANK_PAGE = "about:blank"
    const val MINIMUM_INTERVAL_MILLIS = 1_500L
  }
}
