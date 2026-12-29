package expo.modules.appblocker.browsing.browser

data class BrowserProfile(
  val packageName: String,
  val addressBarId: String,
  val privatePageIds: List<String>,
) {
  val canDetectPrivatePages: Boolean
    get() = privatePageIds.isNotEmpty()
}
