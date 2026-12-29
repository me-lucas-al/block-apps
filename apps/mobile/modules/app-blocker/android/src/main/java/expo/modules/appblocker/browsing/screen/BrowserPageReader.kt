package expo.modules.appblocker.browsing.screen

import android.accessibilityservice.AccessibilityService
import android.view.accessibility.AccessibilityNodeInfo
import expo.modules.appblocker.browsing.browser.BrowserProfile
import expo.modules.appblocker.browsing.decision.BrowserPage

class BrowserPageReader(private val service: AccessibilityService) {
  fun findScreenOf(packageName: String): AccessibilityNodeInfo? =
    service.rootInActiveWindow?.takeIf { it.packageName?.toString() == packageName }

  fun read(screen: AccessibilityNodeInfo, profile: BrowserProfile): BrowserPage =
    BrowserPage(
      addressText = readAddressText(screen, profile),
      isPrivate = profile.privatePageIds.any { isVisible(screen, it) },
    )

  private fun readAddressText(screen: AccessibilityNodeInfo, profile: BrowserProfile): String? {
    val addressBar = screen.findAccessibilityNodeInfosByViewId(profile.addressBarId).firstOrNull()
    if (addressBar == null || addressBar.isFocused) return null
    return addressBar.text?.toString()?.ifBlank { null }
  }

  private fun isVisible(screen: AccessibilityNodeInfo, viewId: String): Boolean =
    screen.findAccessibilityNodeInfosByViewId(viewId).any { it.isVisibleToUser }
}
