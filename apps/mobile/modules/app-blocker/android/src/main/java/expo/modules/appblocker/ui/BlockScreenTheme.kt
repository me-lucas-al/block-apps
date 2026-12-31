package expo.modules.appblocker.ui

import android.content.Context
import android.content.res.ColorStateList
import android.graphics.Color
import android.graphics.drawable.GradientDrawable
import android.graphics.drawable.RippleDrawable
import expo.modules.appblocker.R

internal class BlockScreenTheme(private val context: Context) {
  val prohibitedRed: Int = Color.parseColor("#F87171")
  private val pillBackground: Int = Color.parseColor("#2A191B")

  fun badgeBackground(): GradientDrawable = GradientDrawable().apply {
    cornerRadius = dp(999).toFloat()
    setColor(pillBackground)
  }

  fun buttonBackground(): RippleDrawable = RippleDrawable(
    ColorStateList.valueOf(context.getColor(R.color.app_blocker_shut_muted_ink)),
    GradientDrawable().apply {
      cornerRadius = dp(14).toFloat()
      setColor(Color.parseColor("#85CBE8"))
    },
    null,
  )

  fun dp(value: Int): Int = (value * context.resources.displayMetrics.density).toInt()
}
