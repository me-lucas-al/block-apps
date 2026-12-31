import { Text, View } from 'react-native'
import { createThemedStyles } from '../../theme/createThemedStyles'
import { useTextStyles } from '../../theme/useTextStyles'
import { useThemeColors } from '../../theme/useThemeColors'
import { Button } from '../ui/button/Button'
import { SystemIcon } from '../ui/SystemIcon'
import { StatusBadge } from '../ui/status/StatusBadge'

type ProtectionRowProps = {
  id?: string
  title: string
  description: string
  active: boolean
  actionLabel: string
  onAction: () => void
}

export function ProtectionRow(props: ProtectionRowProps) {
  const { id, title, description, active, actionLabel, onAction } = props
  const textStyles = useTextStyles()
  const styles = useProtectionRowStyles()
  const colors = useThemeColors()
  const iconName = id === 'device-admin' ? 'lock-outline' : 'shield-alert-outline'

  return (
    <View style={styles.row}>
      <SystemIcon
        name={active ? 'shield-check' : iconName}
        size={21}
        color={active ? colors.ok : colors.onOpeningSoft}
      />
      <View style={styles.texts}>
        <Text style={textStyles.itemTitle}>{title}</Text>
        <Text style={textStyles.muted}>{description}</Text>
        <View style={styles.badge}>
          <StatusBadge
            tone={active ? 'active' : 'pending'}
            label={active ? 'Funcionando' : 'Falta ativar'}
          />
        </View>
      </View>
      {!active && (
        <Button label={actionLabel} accessibilityLabel={`${actionLabel}: ${title}`} onPress={onAction} />
      )}
    </View>
  )
}

const useProtectionRowStyles = createThemedStyles(() => ({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    minHeight: 58,
    paddingVertical: 12,
  },
  texts: { flex: 1, minWidth: 0, gap: 2 },
  badge: { alignSelf: 'flex-start', marginTop: 4 },
}))
