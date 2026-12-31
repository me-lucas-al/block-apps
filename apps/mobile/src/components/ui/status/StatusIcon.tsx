import { useThemeColors } from '../../../theme/useThemeColors'
import { SystemIcon, type SystemIconName } from '../SystemIcon'

export type StatusTone = 'active' | 'inactive' | 'pending'

const ICON_BY_TONE: Readonly<Record<StatusTone, SystemIconName>> = {
  active: 'check-circle',
  inactive: 'circle-outline',
  pending: 'clock-outline',
}

export function StatusIcon({ tone }: { tone: StatusTone }) {
  const colors = useThemeColors()
  const iconColor =
    tone === 'active'
      ? colors.ok
      : tone === 'pending'
        ? colors.onOpeningSoft
        : colors.mutedInk

  return <SystemIcon name={ICON_BY_TONE[tone]} size={15} color={iconColor} />
}
