import { fontSize, radius, spacing } from '@block-apps/design'
import { MINIMUM_CONTROL_HEIGHT } from '../../../theme/controlSizes'
import { createThemedStyles } from '../../../theme/createThemedStyles'

export const useFieldStyles = createThemedStyles((colors) => ({
  field: { gap: spacing.xs },
  label: { fontSize: fontSize.label, fontWeight: '600', color: colors.ink },
  hint: { fontSize: fontSize.caption, lineHeight: 18, color: colors.mutedInk },
  control: {
    minHeight: MINIMUM_CONTROL_HEIGHT,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.controlLine,
    borderRadius: radius.control,
    backgroundColor: colors.surface,
    justifyContent: 'center',
  },
  inputText: { fontSize: fontSize.body, color: colors.ink },
  blankText: { fontSize: fontSize.body, color: colors.mutedInk },
  focused: { borderColor: colors.primary, borderWidth: 2, paddingHorizontal: spacing.md - 1 },
  pressed: { backgroundColor: colors.sunken },
}))
