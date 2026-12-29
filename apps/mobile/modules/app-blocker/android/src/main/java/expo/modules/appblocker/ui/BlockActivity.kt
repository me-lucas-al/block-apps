package expo.modules.appblocker.ui

import android.app.Activity
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.graphics.Typeface
import android.os.Bundle
import android.view.Gravity
import android.widget.Button
import android.widget.LinearLayout
import android.widget.TextView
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
    setContentView(buildContent(browsingMessage ?: buildAppMessage(blockedPackage)))
  }

  private fun buildAppMessage(blockedPackage: String): String =
    getString(R.string.app_blocker_blocked_message, resolveLabel(blockedPackage))

  private fun buildContent(message: String): LinearLayout {
    val padding = (24 * resources.displayMetrics.density).toInt()
    return LinearLayout(this).apply {
      orientation = LinearLayout.VERTICAL
      gravity = Gravity.CENTER
      setPadding(padding, padding, padding, padding)
      addView(titleView())
      addView(messageView(message))
      addView(homeButton())
    }
  }

  private fun titleView() = TextView(this).apply {
    text = getString(R.string.app_blocker_blocked_title)
    textSize = 24f
    setTypeface(typeface, Typeface.BOLD)
    gravity = Gravity.CENTER
  }

  private fun messageView(message: String) = TextView(this).apply {
    text = message
    gravity = Gravity.CENTER
    setPadding(0, 16, 0, 32)
  }

  private fun homeButton() = Button(this).apply {
    text = getString(R.string.app_blocker_back_home)
    setOnClickListener { goHome() }
  }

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
