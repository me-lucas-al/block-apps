package expo.modules.appblocker.ui

import android.content.Context
import android.graphics.Color
import android.graphics.Typeface
import android.os.Build
import android.view.Gravity
import android.view.View
import android.view.ViewGroup.LayoutParams.MATCH_PARENT
import android.view.ViewGroup.LayoutParams.WRAP_CONTENT
import android.widget.Button
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import androidx.core.graphics.drawable.DrawableCompat
import expo.modules.appblocker.R

class BlockScreenBuilder(private val context: Context, private val onLeave: () -> Unit) {
  private val theme = BlockScreenTheme(context)

  fun buildScreen(message: String): View = ScrollView(context).apply {
    isFillViewport = true
    fitsSystemWindows = true
    setBackgroundColor(Color.parseColor("#0E141A"))
    addView(contentColumn(message))
  }

  private fun contentColumn(message: String) = LinearLayout(context).apply {
    orientation = LinearLayout.VERTICAL
    gravity = Gravity.CENTER
    setPadding(theme.dp(32), theme.dp(40), theme.dp(32), theme.dp(40))
    addView(
      prohibitedBadge(),
      LinearLayout.LayoutParams(WRAP_CONTENT, WRAP_CONTENT).apply { bottomMargin = theme.dp(28) },
    )
    addView(
      prohibitedIcon(),
      LinearLayout.LayoutParams(theme.dp(68), theme.dp(68)).apply { bottomMargin = theme.dp(20) },
    )
    addView(titleText())
    addView(
      messageText(message),
      LinearLayout.LayoutParams(MATCH_PARENT, WRAP_CONTENT).apply {
        setMargins(0, theme.dp(12), 0, theme.dp(36))
      },
    )
    addView(leaveButton(), LinearLayout.LayoutParams(MATCH_PARENT, WRAP_CONTENT))
  }

  private fun prohibitedBadge() = TextView(context).apply {
    text = context.getString(R.string.app_blocker_prohibited_badge)
    textSize = 12f
    letterSpacing = 0.1f
    setTypeface(typeface, Typeface.BOLD)
    setTextColor(theme.prohibitedRed)
    setPadding(theme.dp(14), theme.dp(6), theme.dp(14), theme.dp(6))
    background = theme.badgeBackground()
  }

  private fun prohibitedIcon() = ImageView(context).apply {
    importantForAccessibility = View.IMPORTANT_FOR_ACCESSIBILITY_NO
    val drawable = context.getDrawable(R.drawable.ic_block_prohibited)?.mutate()
    if (drawable != null) {
      DrawableCompat.setTint(drawable, theme.prohibitedRed)
      setImageDrawable(drawable)
    }
  }

  private fun titleText() = TextView(context).apply {
    text = context.getString(R.string.app_blocker_blocked_title)
    textSize = 28f
    gravity = Gravity.CENTER
    setTypeface(typeface, Typeface.BOLD)
    setTextColor(Color.parseColor("#EEF3F7"))
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) isAccessibilityHeading = true
  }

  private fun messageText(message: String) = TextView(context).apply {
    text = message
    textSize = 15.5f
    gravity = Gravity.CENTER
    setLineSpacing(0f, 1.45f)
    setTextColor(Color.parseColor("#8E9FAD"))
  }

  private fun leaveButton() = Button(context).apply {
    text = context.getString(R.string.app_blocker_back_home)
    textSize = 15.5f
    isAllCaps = false
    minHeight = theme.dp(50)
    stateListAnimator = null
    setTypeface(typeface, Typeface.BOLD)
    background = theme.buttonBackground()
    setPadding(theme.dp(24), theme.dp(12), theme.dp(24), theme.dp(12))
    setTextColor(Color.parseColor("#0A1E29"))
    setOnClickListener { onLeave() }
  }
}
