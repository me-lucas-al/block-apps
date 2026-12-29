package expo.modules.appblocker.failures

import android.util.Log

object AccessibilityFailures {
  private const val LOG_TAG = "AppBlocker"

  fun contain(inspection: () -> Unit) {
    try {
      inspection()
    } catch (failure: Exception) {
      Log.w(LOG_TAG, "Screen inspection failed: ${failure.javaClass.simpleName}")
    }
  }
}
