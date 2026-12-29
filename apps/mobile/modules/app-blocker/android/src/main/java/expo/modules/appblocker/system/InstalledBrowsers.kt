package expo.modules.appblocker.system

import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import expo.modules.appblocker.browsing.browser.SupportedBrowsers

class InstalledBrowsers(private val context: Context) {
  private var browserPackages: Set<String> = emptySet()

  fun refresh() {
    val openAnyWebPage = Intent(Intent.ACTION_VIEW, Uri.parse("https://"))
      .addCategory(Intent.CATEGORY_BROWSABLE)
    browserPackages = context.packageManager
      .queryIntentActivities(openAnyWebPage, PackageManager.MATCH_ALL)
      .map { it.activityInfo.packageName }
      .toSet() - context.packageName
  }

  fun contains(packageName: String): Boolean =
    packageName in browserPackages || SupportedBrowsers.find(packageName) != null
}
