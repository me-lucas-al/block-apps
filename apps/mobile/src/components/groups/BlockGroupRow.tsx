import type { BlockGroup } from '@block-apps/core'
import { Pressable, Switch, Text, View } from 'react-native'
import { createThemedStyles } from '../../theme/createThemedStyles'
import { useTextStyles } from '../../theme/useTextStyles'
import { useThemeColors } from '../../theme/useThemeColors'
import { SystemIcon, type SystemIconName } from '../ui/SystemIcon'

const GROUP_ICONS: readonly SystemIconName[] = [
  'account-group-outline',
  'play-circle-outline',
  'gamepad-variant-outline',
  'web',
]

type BlockGroupRowProps = {
  group: BlockGroup
  index: number
  disabled: boolean
  onToggle: (group: BlockGroup) => void
  onDelete: (group: BlockGroup) => void
}

function summarizeItems(count: number): string {
  if (count === 0) return 'Sem itens'
  return count === 1 ? '1 item' : `${count} itens`
}

export function BlockGroupRow({ group, index, disabled, onToggle, onDelete }: BlockGroupRowProps) {
  const textStyles = useTextStyles()
  const colors = useThemeColors()
  const styles = useRowStyles()
  const iconName = GROUP_ICONS[index % GROUP_ICONS.length] ?? 'folder-outline'
  const iconColor = group.enabled ? colors.primary : colors.mutedInk
  const iconBg = group.enabled ? colors.primarySoft : colors.sunken

  return (
    <View style={styles.row}>
      <View style={[styles.iconWell, { backgroundColor: iconBg }]}>
        <SystemIcon name={iconName} size={20} color={iconColor} />
      </View>
      <View style={styles.texts}>
        <Text style={textStyles.itemTitle}>{group.name}</Text>
        <Text style={textStyles.muted}>
          {`${summarizeItems(group.items.length)} · ${group.enabled ? 'Ativado' : 'Desativado'}`}
        </Text>
      </View>
      <Switch
        accessibilityLabel={`Ativar grupo ${group.name}`}
        value={group.enabled}
        disabled={disabled}
        trackColor={{ false: colors.switchOff, true: colors.primary }}
        thumbColor={group.enabled ? colors.onPrimary : colors.switchThumb}
        onValueChange={() => onToggle(group)}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Excluir grupo ${group.name}`}
        disabled={disabled}
        onPress={() => onDelete(group)}
        style={({ pressed }) => [styles.deleteButton, pressed && styles.deletePressed]}
      >
        <SystemIcon name="trash-can-outline" size={20} color={colors.mutedInk} />
      </Pressable>
    </View>
  )
}

const useRowStyles = createThemedStyles((colors) => ({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconWell: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  texts: { flex: 1, minWidth: 0, gap: 2 },
  deleteButton: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  deletePressed: { backgroundColor: colors.sunken },
}))
