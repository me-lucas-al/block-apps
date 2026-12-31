package expo.modules.appblocker.system

import android.content.Context
import android.content.Intent

class InstalledApps(private val context: Context) {
  private val iconCache = AppIconCache(context)

  fun listLaunchable(): List<Map<String, String>> {
    val packageManager = context.packageManager
    val launcherIntent = Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER)

    return packageManager.queryIntentActivities(launcherIntent, 0)
      .distinctBy { it.activityInfo.packageName }
      .filter { it.activityInfo.packageName != context.packageName }
      .map { info ->
        val packageName = info.activityInfo.packageName
        val label = info.loadLabel(packageManager).toString()
        val iconUri = runCatching { iconCache.uriFor(packageName, info.loadIcon(packageManager)) }
          .getOrDefault("")
        mapOf(
          "packageName" to packageName,
          "label" to label,
          "iconUri" to iconUri,
        )
      }
      .sortedBy { it["label"]?.lowercase() }
  }
}
