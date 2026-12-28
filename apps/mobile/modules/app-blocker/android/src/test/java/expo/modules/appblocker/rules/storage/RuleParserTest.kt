package expo.modules.appblocker.rules.storage

import expo.modules.appblocker.rules.model.RuleTargetType
import org.junit.Assert.assertEquals
import org.junit.Test

class RuleParserTest {
  @Test
  fun readsTheTargetType() {
    val rulesJson = """[{"targetType":"keyword","target":"aposta","mode":"always","windows":[]}]"""
    assertEquals(RuleTargetType.KEYWORD, RuleParser.parse(rulesJson).single().targetType)
  }

  @Test
  fun rulesStoredBeforeTheTargetTypeExistedAreAppRules() {
    val rulesJson = """[{"target":"com.a","mode":"always","windows":[]}]"""
    assertEquals(RuleTargetType.APP, RuleParser.parse(rulesJson).single().targetType)
  }
}
