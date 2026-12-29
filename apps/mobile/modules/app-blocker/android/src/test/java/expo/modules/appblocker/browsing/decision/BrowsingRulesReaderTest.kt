package expo.modules.appblocker.browsing.decision

import expo.modules.appblocker.rules.model.NativeRule
import expo.modules.appblocker.rules.model.TimeWindow
import expo.modules.appblocker.rules.model.WeekMoment
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class BrowsingRulesReaderTest {
  private val mondayNoon = WeekMoment(dayOfWeek = 1, minuteOfDay = 12 * 60)

  private fun always(targetType: String, target: String) =
    NativeRule(target, always = true, windows = emptyList(), targetType = targetType)

  @Test
  fun appRulesAloneNeedNoBrowsingInspection() {
    assertTrue(BrowsingRulesReader.read(listOf(always("app", "com.a")), mondayNoon).isEmpty)
  }

  @Test
  fun adultContentAddsItsOwnSearchKeywords() {
    val rules = BrowsingRulesReader.read(listOf(always("protection", "adult-content")), mondayNoon)
    assertTrue(rules.blocksAdultContent)
    assertTrue("porno" in rules.blockedKeywords)
  }

  @Test
  fun keywordsInsideAnAllowedWindowAreNotBlocked() {
    val lunchWindow = TimeWindow(setOf(1), 11 * 60, 13 * 60)
    val lunchKeyword = NativeRule("aposta", false, listOf(lunchWindow), "keyword")
    val rules = BrowsingRulesReader.read(listOf(lunchKeyword), mondayNoon)
    assertEquals(emptyList<String>(), rules.blockedKeywords)
  }
}
