package expo.modules.appblocker.system

import android.content.Context
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.drawable.Drawable
import android.net.Uri
import java.io.File
import java.io.FileOutputStream

private const val ICON_SIZE_PX = 72
private const val CACHE_FOLDER = "app-icons"

class AppIconCache(context: Context) {
  private val directory = File(context.cacheDir, CACHE_FOLDER).apply { mkdirs() }

  fun uriFor(packageName: String, drawable: Drawable): String {
    val file = File(directory, "$packageName.png")
    if (!file.exists()) writeIcon(file, drawable)
    return Uri.fromFile(file).toString()
  }

  private fun writeIcon(file: File, drawable: Drawable) {
    val bitmap = Bitmap.createBitmap(ICON_SIZE_PX, ICON_SIZE_PX, Bitmap.Config.ARGB_8888)
    val canvas = Canvas(bitmap)
    drawable.setBounds(0, 0, ICON_SIZE_PX, ICON_SIZE_PX)
    drawable.draw(canvas)
    FileOutputStream(file).use { stream ->
      bitmap.compress(Bitmap.CompressFormat.PNG, 90, stream)
    }
    bitmap.recycle()
  }
}
