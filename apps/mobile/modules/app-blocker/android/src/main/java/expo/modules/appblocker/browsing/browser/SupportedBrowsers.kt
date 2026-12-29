package expo.modules.appblocker.browsing.browser

object SupportedBrowsers {
  private val CHROME = BrowserProfile(
    packageName = "com.android.chrome",
    addressBarId = "com.android.chrome:id/url_bar",
    privatePageIds = listOf(
      "com.android.chrome:id/new_tab_incognito_container",
      "com.android.chrome:id/incognito_indicator",
    ),
  )

  private val SAMSUNG_INTERNET = BrowserProfile(
    packageName = "com.sec.android.app.sbrowser",
    addressBarId = "com.sec.android.app.sbrowser:id/location_bar_edit_text",
    privatePageIds = emptyList(),
  )

  private val PROFILES = listOf(CHROME, SAMSUNG_INTERNET).associateBy { it.packageName }

  fun find(packageName: String): BrowserProfile? = PROFILES[packageName]
}
