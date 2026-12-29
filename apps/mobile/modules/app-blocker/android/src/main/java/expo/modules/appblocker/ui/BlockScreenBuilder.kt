package expo.modules.appblocker.ui

import android.content.Context
import android.content.res.ColorStateList
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.graphics.drawable.RippleDrawable
import android.os.Build
import android.view.Gravity
import android.view.View
import android.view.ViewGroup.LayoutParams.MATCH_PARENT
import android.view.ViewGroup.LayoutParams.WRAP_CONTENT
import android.widget.Button
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import expo.modules.appblocker.R

class BlockScreenBuilder(private val context: Context, private val onLeave: () -> Unit) {
  fun buildScreen(message: String): View = LinearLayout(context).apply {
    orientation = LinearLayout.HORIZONTAL
    fitsSystemWindows = true
    setBackgroundColor(context.getColor(R.color.app_blocker_shut_field))
    addView(scrollingTexts(message), LinearLayout.LayoutParams(0, MATCH_PARENT, 1f))
    addView(openingStripe(), LinearLayout.LayoutParams(toPixels(6), MATCH_PARENT).apply { marginEnd = toPixels(32) })
  }

  private fun scrollingTexts(message: String) = ScrollView(context).apply {
    isFillViewport = true
    addView(textColumn(message))
  }

  private fun textColumn(message: String) = LinearLayout(context).apply {
    orientation = LinearLayout.VERTICAL
    gravity = Gravity.CENTER_VERTICAL
    setPadding(toPixels(24), toPixels(24), toPixels(24), toPixels(24))
    addView(titleText())
    addView(messageText(message))
    addView(leaveButton(), LinearLayout.LayoutParams(WRAP_CONTENT, WRAP_CONTENT))
  }

  private fun titleText() = TextView(context).apply {
    text = context.getString(R.string.app_blocker_blocked_title)
    textSize = 28f
    setTypeface(typeface, Typeface.BOLD)
    setTextColor(context.getColor(R.color.app_blocker_shut_ink))
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) isAccessibilityHeading = true
  }

  private fun messageText(message: String) = TextView(context).apply {
    text = message
    textSize = 16f
    setLineSpacing(0f, 1.3f)
    setTextColor(context.getColor(R.color.app_blocker_shut_muted_ink))
    setPadding(0, toPixels(12), 0, toPixels(24))
  }

  private fun leaveButton() = Button(context).apply {
    text = context.getString(R.string.app_blocker_back_home)
    textSize = 16f
    isAllCaps = false
    minHeight = toPixels(48)
    stateListAnimator = null
    background = leaveButtonBackground()
    setPadding(toPixels(24), toPixels(8), toPixels(24), toPixels(8))
    setTextColor(context.getColor(R.color.app_blocker_shut_field))
    setOnClickListener { onLeave() }
  }

  private fun leaveButtonBackground(): RippleDrawable {
    val shape = GradientDrawable().apply {
      cornerRadius = toPixels(10).toFloat()
      setColor(context.getColor(R.color.app_blocker_shut_ink))
    }
    val pressedColor = ColorStateList.valueOf(context.getColor(R.color.app_blocker_shut_muted_ink))
    return RippleDrawable(pressedColor, shape, null)
  }

  private fun openingStripe() = View(context).apply {
    setBackgroundColor(context.getColor(R.color.app_blocker_shut_opening))
    importantForAccessibility = View.IMPORTANT_FOR_ACCESSIBILITY_NO
  }

  private fun toPixels(densityPixels: Int): Int =
    (densityPixels * context.resources.displayMetrics.density).toInt()
}
