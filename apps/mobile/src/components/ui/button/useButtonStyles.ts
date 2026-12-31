import { spacing } from '@block-apps/design'
import { createThemedStyles } from '../../../theme/createThemedStyles'
import { fontFamily } from '../../../theme/fonts'

export const useButtonStyles = createThemedStyles((colors) => ({
  base: {
    flexDirection: 'row',
    gap: spacing.sm,
    minHeight: 50,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: { opacity: 0.6 },
  primary: { backgroundColor: colors.primary },
  primaryPressed: { backgroundColor: colors.primaryHover },
  secondary: { borderColor: colors.line },
  secondaryPressed: { backgroundColor: colors.sunken },
  ghost: { backgroundColor: 'transparent' },
  ghostPressed: { backgroundColor: colors.sunken },
  danger: { backgroundColor: 'transparent' },
  dangerPressed: { backgroundColor: colors.dangerSoft },
  label: {
    fontFamily: fontFamily.heading,
    fontSize: 15.5,
    fontWeight: '700',
    textAlign: 'center',
  },
  primaryLabel: { color: colors.onPrimary },
  secondaryLabel: { color: colors.ink },
  ghostLabel: { fontFamily: fontFamily.bodySemi, fontWeight: '600', color: colors.mutedInk },
  dangerLabel: { fontFamily: fontFamily.bodySemi, fontWeight: '600', color: colors.danger },
}))
