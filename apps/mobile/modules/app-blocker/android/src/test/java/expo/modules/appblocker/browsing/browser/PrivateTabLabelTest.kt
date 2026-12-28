package expo.modules.appblocker.browsing.browser

import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class PrivateTabLabelTest {
  @Test
  fun recognizesTheMenuItemsThatOpenAPrivateTab() {
    listOf("Nova guia anônima", "New Incognito tab", "Nueva pestaña de Incógnito", "Novo separador anónimo")
      .forEach { assertTrue(it, PrivateTabLabel.isPresentIn(it)) }
  }

  @Test
  fun ignoresOtherItemsAndLongPageLinks() {
    assertFalse(PrivateTabLabel.isPresentIn("Nova guia"))
    assertFalse(PrivateTabLabel.isPresentIn("Alcoólicos Anônimos"))
    assertFalse(PrivateTabLabel.isPresentIn("Entenda como funciona a guia anônima do seu navegador"))
  }
}
