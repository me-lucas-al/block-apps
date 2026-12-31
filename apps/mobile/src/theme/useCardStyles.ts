import { radius, spacing } from '@block-apps/design'
import { createThemedStyles } from './createThemedStyles'

export const useCardStyles = createThemedStyles((colors) => ({
  card: {
    gap: spacing.lg,
    padding: spacing.lg + spacing.xs,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.card,
    backgroundColor: colors.surface,
  },
  divider: {
    borderTopWidth: 1,
    borderTopColor: colors.line,
    paddingTop: spacing.lg,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  rowTexts: { flexGrow: 1, flexShrink: 1, flexBasis: 170, gap: spacing.xs },
}))
