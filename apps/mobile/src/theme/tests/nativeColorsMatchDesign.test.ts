import { lightColors, shutColors } from '@block-apps/design'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import appJson from '../../../app.json'

const BLOCK_SCREEN_COLORS_FILE = join(
  __dirname,
  '../../../modules/app-blocker/android/src/main/res/values/colors.xml',
)

function readAndroidColors(): Record<string, string> {
  const colorsXml = readFileSync(BLOCK_SCREEN_COLORS_FILE, 'utf8')
  const colorEntries = [...colorsXml.matchAll(/<color name="app_blocker_(\w+)">(#\w+)<\/color>/g)]
  return Object.fromEntries(colorEntries.map((entry) => [entry[1], entry[2]]))
}

describe('native colors', () => {
  it('paints the Android block screen with the shut colors of the design package', () => {
    expect(readAndroidColors()).toEqual({
      shut_field: shutColors.field,
      shut_ink: shutColors.ink,
      shut_muted_ink: shutColors.mutedInk,
      shut_opening: shutColors.opening,
    })
  })

  it('uses the brand color behind the adaptive icon', () => {
    expect(appJson.expo.android.adaptiveIcon.backgroundColor).toBe(lightColors.primary)
  })

  it('follows the light or dark theme of the device', () => {
    expect(appJson.expo.userInterfaceStyle).toBe('automatic')
  })
})
