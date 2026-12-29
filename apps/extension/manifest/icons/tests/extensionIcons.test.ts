import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { EXTENSION_ICONS } from '../extensionIcons'

const PNG_WIDTH_OFFSET = 16
const PNG_HEIGHT_OFFSET = 20

describe('EXTENSION_ICONS', () => {
  it.each(Object.entries(EXTENSION_ICONS))('has a %s px square image', (declaredSize, iconPath) => {
    const iconImage = readFileSync(new URL(`../../../${iconPath}`, import.meta.url))

    expect(iconImage.readUInt32BE(PNG_WIDTH_OFFSET)).toBe(Number(declaredSize))
    expect(iconImage.readUInt32BE(PNG_HEIGHT_OFFSET)).toBe(Number(declaredSize))
  })
})
