import { fontSize, radius, spacing } from '@block-apps/design'
import { MINIMUM_CONTROL_HEIGHT } from '../../../theme/controlSizes'
import { createThemedStyles } from '../../../theme/createThemedStyles'

export const useButtonStyles = createThemedStyles((colors) => ({
  base: {
    minHeight: MINIMUM_CONTROL_HEIGHT,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.control,
    borderWidth: 1,
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: { opacity: 0.6 },
  primary: { backgroundColor: colors.primary },
  primaryPressed: { backgroundColor: colors.primaryHover },
  secondary: { borderColor: colors.controlLine },
  secondaryPressed: { backgroundColor: colors.sunken },
  ghost: { backgroundColor: 'transparent' },
  ghostPressed: { backgroundColor: colors.sunken },
  danger: { backgroundColor: 'transparent' },
  dangerPressed: { backgroundColor: colors.dangerSoft },
  label: { fontSize: fontSize.body, fontWeight: '600', textAlign: 'center' },
  primaryLabel: { color: colors.onPrimary },
  secondaryLabel: { color: colors.ink },
  ghostLabel: { color: colors.mutedInk },
  dangerLabel: { color: colors.danger },
}))
