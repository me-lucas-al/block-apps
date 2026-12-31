import { type ColorTokens, darkColors, lightColors } from '@block-apps/design'

export type AppThemeColors = ColorTokens & {
  readonly navBg: string
  readonly timelineTrack: string
  readonly timelineNow: string
  readonly ok: string
  readonly okBg: string
  readonly adult: string
  readonly adultBg: string
  readonly switchOff: string
  readonly switchThumb: string
}

export const lightAppColors: AppThemeColors = {
  ...lightColors,
  canvas: '#F5F7F9',
  surface: '#FFFFFF',
  sunken: '#E9EFF3',
  navBg: '#FFFFFF',
  line: 'rgba(18, 35, 45, 0.09)',
  controlLine: 'rgba(18, 35, 45, 0.16)',
  ink: '#12232D',
  mutedInk: '#586E7C',
  primary: '#1D4155',
  primaryHover: '#163343',
  onPrimary: '#FFFFFF',
  primarySoft: '#DCE8EE',
  onPrimarySoft: '#1D4155',
  opening: '#E5A119',
  openingSoft: '#FDF3D7',
  onOpeningSoft: '#8A5600',
  danger: '#B91C1C',
  dangerSoft: '#FDECEC',
  timelineTrack: '#DCE5EC',
  timelineNow: '#12232D',
  ok: '#15803D',
  okBg: '#E3F4EA',
  adult: '#B91C1C',
  adultBg: '#FDECEC',
  switchOff: '#CBD5DC',
  switchThumb: '#FFFFFF',
}

export const darkAppColors: AppThemeColors = {
  ...darkColors,
  canvas: '#0E141A',
  surface: '#151E27',
  sunken: '#1B2733',
  navBg: '#121921',
  line: 'rgba(255, 255, 255, 0.08)',
  controlLine: 'rgba(255, 255, 255, 0.16)',
  ink: '#EEF3F7',
  mutedInk: '#8E9FAD',
  primary: '#85CBE8',
  primaryHover: '#A6DDF3',
  onPrimary: '#0A1E29',
  primarySoft: '#19313E',
  onPrimarySoft: '#C9E9F7',
  opening: '#F5B83D',
  openingSoft: '#2E2514',
  onOpeningSoft: '#F5B83D',
  danger: '#F87171',
  dangerSoft: '#2A191B',
  timelineTrack: '#223240',
  timelineNow: '#FFFFFF',
  ok: '#34D399',
  okBg: '#132A24',
  adult: '#E56B6F',
  adultBg: '#2A191B',
  switchOff: '#31404D',
  switchThumb: '#E8EEF2',
}
