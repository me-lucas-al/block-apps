package expo.modules.appblocker.ui

import android.content.Context
import android.content.res.ColorStateList
import android.graphics.Color
import android.graphics.drawable.GradientDrawable
import android.graphics.drawable.RippleDrawable
import expo.modules.appblocker.R

internal class BlockScreenTheme(private val context: Context) {
  val prohibitedRed: Int = Color.parseColor("#E5484D")
  private val ringBackground: Int = Color.parseColor("#2A1215")
  private val cardBackground: Int = Color.parseColor("#182128")
  private val cardStroke: Int = Color.parseColor("#3B2024")

  fun badgeBackground(): GradientDrawable = GradientDrawable().apply {
    cornerRadius = dp(999).toFloat()
    setColor(ringBackground)
    setStroke(dp(1), prohibitedRed)
  }

  fun emblemBackground(): GradientDrawable = GradientDrawable().apply {
    shape = GradientDrawable.OVAL
    setColor(ringBackground)
    setStroke(dp(2), prohibitedRed)
  }

  fun cardBackground(): GradientDrawable = GradientDrawable().apply {
    cornerRadius = dp(16).toFloat()
    setColor(cardBackground)
    setStroke(dp(1), cardStroke)
  }

  fun buttonBackground(): RippleDrawable = RippleDrawable(
    ColorStateList.valueOf(context.getColor(R.color.app_blocker_shut_muted_ink)),
    GradientDrawable().apply {
      cornerRadius = dp(16).toFloat()
      setColor(context.getColor(R.color.app_blocker_shut_ink))
    },
    null,
  )

  fun dp(value: Int): Int = (value * context.resources.displayMetrics.density).toInt()
}
