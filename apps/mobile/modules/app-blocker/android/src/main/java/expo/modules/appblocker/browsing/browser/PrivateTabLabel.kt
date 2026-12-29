package expo.modules.appblocker.browsing.browser

object PrivateTabLabel {
  private const val LONGEST_MENU_LABEL = 50
  private val PRIVATE_WORD = Regex("an[oôó]nim[ao]|inc[oó]gnito", RegexOption.IGNORE_CASE)
  private val TAB_WORD =
    Regex("guia|aba|janela|separador|tab|window|pestaña|ventana", RegexOption.IGNORE_CASE)

  fun isPresentIn(label: String): Boolean =
    label.length <= LONGEST_MENU_LABEL &&
      PRIVATE_WORD.containsMatchIn(label) &&
      TAB_WORD.containsMatchIn(label)
}
