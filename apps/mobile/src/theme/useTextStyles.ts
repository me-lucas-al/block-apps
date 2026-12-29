import { fontSize } from '@block-apps/design'
import { createThemedStyles } from './createThemedStyles'

export const useTextStyles = createThemedStyles((colors) => ({
  screenTitle: { fontSize: fontSize.display, lineHeight: 34, fontWeight: '700', color: colors.ink },
  sectionTitle: { fontSize: fontSize.title, fontWeight: '700', color: colors.ink },
  itemTitle: { fontSize: fontSize.body, fontWeight: '600', color: colors.ink },
  body: { fontSize: fontSize.body, lineHeight: 24, color: colors.ink },
  muted: { fontSize: fontSize.label, lineHeight: 20, color: colors.mutedInk },
}))
