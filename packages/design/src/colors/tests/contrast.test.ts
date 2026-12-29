import { describe, expect, it } from 'vitest'
import type { ColorToken } from '../ColorTokens'
import { darkColors } from '../darkColors'
import { lightColors } from '../lightColors'
import { shutColors } from '../shutColors'
import { contrastRatio } from './contrastRatio'

const TEXT_MINIMUM = 4.5
const CONTROL_MINIMUM = 3

const TEXT_PAIRS: ReadonlyArray<readonly [ColorToken, ColorToken]> = [
  ['ink', 'canvas'],
  ['ink', 'surface'],
  ['ink', 'sunken'],
  ['mutedInk', 'canvas'],
  ['mutedInk', 'surface'],
  ['mutedInk', 'sunken'],
  ['primary', 'canvas'],
  ['primary', 'surface'],
  ['onPrimary', 'primary'],
  ['onPrimary', 'primaryHover'],
  ['onPrimarySoft', 'primarySoft'],
  ['danger', 'canvas'],
  ['danger', 'surface'],
  ['onDanger', 'danger'],
  ['onDanger', 'dangerHover'],
  ['onDangerSoft', 'dangerSoft'],
  ['onOpeningSoft', 'openingSoft'],
]

const CONTROL_PAIRS: ReadonlyArray<readonly [ColorToken, ColorToken]> = [
  ['controlLine', 'canvas'],
  ['controlLine', 'surface'],
  ['controlLine', 'sunken'],
  ['primary', 'sunken'],
  ['blocked', 'surface'],
  ['opening', 'blocked'],
]

const THEMES = [
  { theme: 'light', colors: lightColors },
  { theme: 'dark', colors: darkColors },
]

describe.each(THEMES)('$theme theme contrast', ({ colors }) => {
  it.each(TEXT_PAIRS)('%s on %s is readable as text', (foreground, background) => {
    expect(contrastRatio(colors[foreground], colors[background])).toBeGreaterThanOrEqual(TEXT_MINIMUM)
  })

  it.each(CONTROL_PAIRS)('%s on %s is visible as a control', (foreground, background) => {
    expect(contrastRatio(colors[foreground], colors[background])).toBeGreaterThanOrEqual(CONTROL_MINIMUM)
  })
})

describe('blocked page contrast', () => {
  it.each([
    [shutColors.ink, shutColors.field],
    [shutColors.mutedInk, shutColors.field],
    [shutColors.onOpening, shutColors.opening],
  ])('%s on %s is readable as text', (foreground, background) => {
    expect(contrastRatio(foreground, background)).toBeGreaterThanOrEqual(TEXT_MINIMUM)
  })
})
