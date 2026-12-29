package expo.modules.appblocker.rules.evaluation

import expo.modules.appblocker.rules.model.RuleTargetType
import expo.modules.appblocker.rules.model.WeekMoment
import expo.modules.appblocker.rules.storage.RuleStore
import java.util.Calendar

class BlockDecider(
  private val store: RuleStore,
  private val ownPackageName: String,
  private val clock: () -> Calendar = { Calendar.getInstance() },
) {
  fun shouldBlock(packageName: String): Boolean {
    if (packageName == ownPackageName) return false

    val now = WeekMoment.from(clock())
    return store.load().any { rule ->
      rule.targetType == RuleTargetType.APP &&
        rule.target == packageName &&
        RuleEvaluator.isBlocked(rule, now.dayOfWeek, now.minuteOfDay)
    }
  }
}
