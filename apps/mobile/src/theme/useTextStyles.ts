import { fontSize } from '@block-apps/design'
import { createThemedStyles } from './createThemedStyles'
import { fontFamily } from './fonts'

export const useTextStyles = createThemedStyles((colors) => ({
  screenTitle: {
    fontFamily: fontFamily.heading,
    fontSize: 24,
    lineHeight: 30,
    letterSpacing: -0.4,
    includeFontPadding: false,
    color: colors.ink,
  },
  heroTitle: {
    fontFamily: fontFamily.heading,
    fontSize: 21,
    lineHeight: 27,
    letterSpacing: -0.3,
    includeFontPadding: false,
    color: colors.ink,
  },
  sectionTitle: {
    fontFamily: fontFamily.heading,
    fontSize: 12,
    letterSpacing: 0.7,
    textTransform: 'uppercase',
    includeFontPadding: false,
    color: colors.mutedInk,
  },
  itemTitle: {
    fontFamily: fontFamily.bodyMedium,
    fontSize: 15.5,
    lineHeight: 21,
    includeFontPadding: false,
    color: colors.ink,
  },
  body: {
    fontFamily: fontFamily.body,
    fontSize: fontSize.body,
    lineHeight: 23,
    includeFontPadding: false,
    color: colors.ink,
  },
  muted: {
    fontFamily: fontFamily.body,
    fontSize: 13,
    lineHeight: 18,
    includeFontPadding: false,
    color: colors.mutedInk,
  },
}))
