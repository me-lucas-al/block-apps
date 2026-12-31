import { fontSize } from '@block-apps/design'
import { createThemedStyles } from './createThemedStyles'
import { fontFamily } from './fonts'

export const useTextStyles = createThemedStyles((colors) => ({
  screenTitle: {
    fontFamily: fontFamily.heading,
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '700',
    letterSpacing: -0.4,
    color: colors.ink,
  },
  heroTitle: {
    fontFamily: fontFamily.heading,
    fontSize: 21,
    lineHeight: 27,
    fontWeight: '700',
    letterSpacing: -0.3,
    color: colors.ink,
  },
  sectionTitle: {
    fontFamily: fontFamily.heading,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.7,
    textTransform: 'uppercase',
    color: colors.mutedInk,
  },
  itemTitle: {
    fontFamily: fontFamily.bodyMedium,
    fontSize: 15.5,
    lineHeight: 21,
    fontWeight: '500',
    color: colors.ink,
  },
  body: {
    fontFamily: fontFamily.body,
    fontSize: fontSize.body,
    lineHeight: 23,
    color: colors.ink,
  },
  muted: {
    fontFamily: fontFamily.body,
    fontSize: 13,
    lineHeight: 18,
    color: colors.mutedInk,
  },
}))
