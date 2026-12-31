package expo.modules.appblocker.ui

import android.content.Context
import android.graphics.Typeface
import android.os.Build
import android.view.Gravity
import android.view.View
import android.view.ViewGroup.LayoutParams.MATCH_PARENT
import android.view.ViewGroup.LayoutParams.WRAP_CONTENT
import android.widget.Button
import android.widget.FrameLayout
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import expo.modules.appblocker.R

class BlockScreenBuilder(private val context: Context, private val onLeave: () -> Unit) {
  private val theme = BlockScreenTheme(context)

  fun buildScreen(message: String): View = LinearLayout(context).apply {
    orientation = LinearLayout.VERTICAL
    fitsSystemWindows = true
    setBackgroundColor(context.getColor(R.color.app_blocker_shut_field))
    addView(topAccentBar(), LinearLayout.LayoutParams(MATCH_PARENT, theme.dp(5)))
    addView(scrollingContent(message), LinearLayout.LayoutParams(MATCH_PARENT, 0, 1f))
  }

  private fun topAccentBar() = View(context).apply {
    setBackgroundColor(theme.prohibitedRed)
    importantForAccessibility = View.IMPORTANT_FOR_ACCESSIBILITY_NO
  }

  private fun scrollingContent(message: String) = ScrollView(context).apply {
    isFillViewport = true
    addView(contentColumn(message))
  }

  private fun contentColumn(message: String) = LinearLayout(context).apply {
    orientation = LinearLayout.VERTICAL
    gravity = Gravity.CENTER
    setPadding(theme.dp(28), theme.dp(36), theme.dp(28), theme.dp(36))
    addView(prohibitedBadge(), LinearLayout.LayoutParams(WRAP_CONTENT, WRAP_CONTENT).apply { bottomMargin = theme.dp(24) })
    addView(prohibitedEmblem(), LinearLayout.LayoutParams(theme.dp(120), theme.dp(120)).apply { bottomMargin = theme.dp(24) })
    addView(titleText())
    addView(messageCard(message), LinearLayout.LayoutParams(MATCH_PARENT, WRAP_CONTENT).apply { setMargins(0, theme.dp(20), 0, theme.dp(32)) })
    addView(leaveButton(), LinearLayout.LayoutParams(MATCH_PARENT, WRAP_CONTENT))
  }

  private fun prohibitedBadge() = TextView(context).apply {
    text = context.getString(R.string.app_blocker_prohibited_badge)
    textSize = 12f
    letterSpacing = 0.14f
    setTypeface(typeface, Typeface.BOLD)
    setTextColor(theme.prohibitedRed)
    setPadding(theme.dp(16), theme.dp(6), theme.dp(16), theme.dp(6))
    background = theme.badgeBackground()
  }

  private fun prohibitedEmblem() = FrameLayout(context).apply {
    background = theme.emblemBackground()
    val icon = ImageView(context).apply { setImageResource(R.drawable.ic_block_prohibited) }
    icon.importantForAccessibility = View.IMPORTANT_FOR_ACCESSIBILITY_NO
    addView(icon, FrameLayout.LayoutParams(theme.dp(64), theme.dp(64), Gravity.CENTER))
  }

  private fun titleText() = TextView(context).apply {
    text = context.getString(R.string.app_blocker_blocked_title)
    textSize = 30f
    gravity = Gravity.CENTER
    setTypeface(typeface, Typeface.BOLD)
    setTextColor(context.getColor(R.color.app_blocker_shut_ink))
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) isAccessibilityHeading = true
  }

  private fun messageCard(message: String) = TextView(context).apply {
    text = message
    textSize = 16f
    gravity = Gravity.CENTER
    setLineSpacing(0f, 1.35f)
    setTextColor(context.getColor(R.color.app_blocker_shut_muted_ink))
    setPadding(theme.dp(20), theme.dp(18), theme.dp(20), theme.dp(18))
    background = theme.cardBackground()
  }

  private fun leaveButton() = Button(context).apply {
    text = context.getString(R.string.app_blocker_back_home)
    textSize = 16f
    isAllCaps = false
    minHeight = theme.dp(52)
    stateListAnimator = null
    setTypeface(typeface, Typeface.BOLD)
    background = theme.buttonBackground()
    setPadding(theme.dp(24), theme.dp(12), theme.dp(24), theme.dp(12))
    setTextColor(context.getColor(R.color.app_blocker_shut_field))
    setOnClickListener { onLeave() }
  }
}
