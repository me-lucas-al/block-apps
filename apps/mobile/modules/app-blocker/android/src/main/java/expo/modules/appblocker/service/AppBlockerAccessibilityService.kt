package expo.modules.appblocker.service

import android.accessibilityservice.AccessibilityService
import android.os.Handler
import android.os.Looper
import android.view.accessibility.AccessibilityEvent
import expo.modules.appblocker.browsing.screen.BrowserPageReader
import expo.modules.appblocker.browsing.screen.BrowsingBlocker
import expo.modules.appblocker.browsing.screen.BrowsingGuard
import expo.modules.appblocker.failures.AccessibilityFailures
import expo.modules.appblocker.rules.evaluation.BlockDecider
import expo.modules.appblocker.rules.storage.RuleStore
import expo.modules.appblocker.system.InstalledBrowsers
import expo.modules.appblocker.ui.BlockActivity

class AppBlockerAccessibilityService : AccessibilityService() {
  private val installedBrowsers by lazy { InstalledBrowsers(this) }
  private var decider: BlockDecider? = null
  private var browsingGuard: BrowsingGuard? = null
  private var foregroundPackage: String? = null
  private val recheckHandler = Handler(Looper.getMainLooper())

  private val recheckForegroundApp = object : Runnable {
    override fun run() {
      AccessibilityFailures.contain {
        installedBrowsers.refresh()
        readPackageOnScreen()?.let(::enforceRulesOn)
      }
      recheckHandler.postDelayed(this, RECHECK_INTERVAL_MILLIS)
    }
  }

  override fun onServiceConnected() {
    val store = RuleStore(this)
    installedBrowsers.refresh()
    decider = BlockDecider(store, packageName)
    browsingGuard =
      BrowsingGuard(store, installedBrowsers, BrowserPageReader(this), BrowsingBlocker(this))
    recheckHandler.removeCallbacks(recheckForegroundApp)
    recheckHandler.postDelayed(recheckForegroundApp, RECHECK_INTERVAL_MILLIS)
  }

  override fun onAccessibilityEvent(event: AccessibilityEvent?) {
    val eventPackage = event?.packageName?.toString() ?: return
    AccessibilityFailures.contain { inspectEvent(event, eventPackage) }
  }

  private fun inspectEvent(event: AccessibilityEvent, eventPackage: String) {
    when (event.eventType) {
      AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED -> {
        foregroundPackage = eventPackage
        enforceRulesOn(eventPackage)
      }
      AccessibilityEvent.TYPE_WINDOW_CONTENT_CHANGED ->
        browsingGuard?.inspectScreen(eventPackage)
      AccessibilityEvent.TYPE_VIEW_CLICKED ->
        browsingGuard?.inspectClick(eventPackage) { readClickedLabel(event) }
    }
  }

  override fun onInterrupt() = Unit

  override fun onDestroy() {
    recheckHandler.removeCallbacks(recheckForegroundApp)
    browsingGuard?.cancelScheduledInspection()
    super.onDestroy()
  }

  private fun enforceRulesOn(currentPackage: String) {
    if (decider?.shouldBlock(currentPackage) == true) {
      performGlobalAction(GLOBAL_ACTION_HOME)
      startActivity(BlockActivity.createIntent(this, currentPackage))
      return
    }
    browsingGuard?.inspectScreen(currentPackage)
  }

  private fun readPackageOnScreen(): String? =
    rootInActiveWindow?.packageName?.toString() ?: foregroundPackage

  private fun readClickedLabel(event: AccessibilityEvent): String =
    (event.text + event.contentDescription).filterNotNull().joinToString(" ")

  private companion object {
    const val RECHECK_INTERVAL_MILLIS = 30_000L
  }
}
