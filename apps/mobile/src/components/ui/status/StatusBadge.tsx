import { fontSize, radius, spacing } from '@block-apps/design'
import { Text, View } from 'react-native'
import { createThemedStyles } from '../../../theme/createThemedStyles'
import { StatusIcon, type StatusTone } from './StatusIcon'

type StatusBadgeProps = {
  tone: StatusTone
  label: string
}

export function StatusBadge({ tone, label }: StatusBadgeProps) {
  const styles = useStatusBadgeStyles()

  return (
    <View style={[styles.badge, styles[tone]]}>
      <StatusIcon tone={tone} />
      <Text style={[styles.label, styles[`${tone}Label`]]}>{label}</Text>
    </View>
  )
}

const useStatusBadgeStyles = createThemedStyles((colors) => ({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.xs,
    marginTop: spacing.xs,
    paddingVertical: 3,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.pill,
  },
  active: { backgroundColor: colors.okBg },
  inactive: { backgroundColor: colors.sunken },
  pending: { backgroundColor: colors.openingSoft },
  label: { flexShrink: 1, fontSize: fontSize.caption, fontWeight: '600' },
  activeLabel: { color: colors.ok },
  inactiveLabel: { color: colors.mutedInk },
  pendingLabel: { color: colors.onOpeningSoft },
}))
