package expo.modules.appblocker.rules.model

import java.util.Calendar

data class WeekMoment(val dayOfWeek: Int, val minuteOfDay: Int) {
  companion object {
    fun from(calendar: Calendar) = WeekMoment(
      dayOfWeek = calendar.get(Calendar.DAY_OF_WEEK) - 1,
      minuteOfDay = calendar.get(Calendar.HOUR_OF_DAY) * 60 + calendar.get(Calendar.MINUTE),
    )
  }
}
