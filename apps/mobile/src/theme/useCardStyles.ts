import { radius, spacing } from '@block-apps/design'
import { createThemedStyles } from './createThemedStyles'

export const useCardStyles = createThemedStyles((colors) => ({
  card: {
    gap: spacing.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.card,
    backgroundColor: colors.surface,
  },
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: spacing.md },
  rowTexts: { flexGrow: 1, flexShrink: 1, flexBasis: 180, gap: 2 },
}))
