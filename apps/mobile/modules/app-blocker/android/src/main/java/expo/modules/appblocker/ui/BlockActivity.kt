package expo.modules.appblocker.ui

import android.app.Activity
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Bundle
import expo.modules.appblocker.R
import expo.modules.appblocker.browsing.decision.BrowsingBlockReason

class BlockActivity : Activity() {
  override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    showBlockContent(intent)
  }

  override fun onNewIntent(intent: Intent) {
    super.onNewIntent(intent)
    showBlockContent(intent)
  }

  @Deprecated("Back navigation must not return to the blocked app")
  override fun onBackPressed() = goHome()

  private fun showBlockContent(blockIntent: Intent) {
    val browsingMessage = blockIntent.getStringExtra(EXTRA_MESSAGE)
    val blockedPackage = blockIntent.getStringExtra(EXTRA_PACKAGE).orEmpty()
    val message = browsingMessage ?: buildAppMessage(blockedPackage)
    title = message
    setContentView(BlockScreenBuilder(this, ::goHome).buildScreen(message))
  }

  private fun buildAppMessage(blockedPackage: String): String =
    getString(R.string.app_blocker_blocked_message, resolveLabel(blockedPackage))

  private fun goHome() {
    val home = Intent(Intent.ACTION_MAIN)
      .addCategory(Intent.CATEGORY_HOME)
      .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
    startActivity(home)
    finish()
  }

  private fun resolveLabel(packageName: String): String = try {
    packageManager.getApplicationLabel(packageManager.getApplicationInfo(packageName, 0)).toString()
  } catch (notFound: PackageManager.NameNotFoundException) {
    packageName
  }

  companion object {
    private const val EXTRA_PACKAGE = "blockedPackage"
    private const val EXTRA_MESSAGE = "blockMessage"

    fun createIntent(context: Context, blockedPackage: String): Intent =
      createBlockIntent(context).putExtra(EXTRA_PACKAGE, blockedPackage)

    fun createBrowsingIntent(context: Context, reason: BrowsingBlockReason): Intent =
      createBlockIntent(context)
        .putExtra(EXTRA_MESSAGE, context.getString(BrowsingBlockTexts.messageOf(reason)))

    private fun createBlockIntent(context: Context): Intent =
      Intent(context, BlockActivity::class.java)
        .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP)
  }
}
