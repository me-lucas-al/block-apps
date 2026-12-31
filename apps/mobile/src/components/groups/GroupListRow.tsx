import type { BlockGroup } from '@block-apps/core'
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native'
import { createThemedStyles } from '../../theme/createThemedStyles'
import { useTextStyles } from '../../theme/useTextStyles'
import { useThemeColors } from '../../theme/useThemeColors'
import { SystemIcon, type SystemIconName } from '../ui/SystemIcon'

type GroupListRowProps = {
  group: BlockGroup
  iconName: SystemIconName
  disabled: boolean
  showDivider: boolean
  onEdit: (group: BlockGroup) => void
  onToggle: (group: BlockGroup) => void
}

function summarizeItems(count: number): string {
  if (count === 0) return 'Sem itens'
  return count === 1 ? '1 item' : `${count} itens`
}

export function GroupListRow({
  group,
  iconName,
  disabled,
  showDivider,
  onEdit,
  onToggle,
}: GroupListRowProps) {
  const textStyles = useTextStyles()
  const colors = useThemeColors()
  const styles = useRowStyles()

  return (
    <View style={[styles.row, showDivider && styles.divider]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Editar grupo ${group.name}`}
        onPress={() => onEdit(group)}
        style={({ pressed }) => [layoutStyles.hit, pressed && styles.pressed]}
      >
        <SystemIcon name={iconName} size={21} color={group.enabled ? colors.primary : colors.mutedInk} />
        <View style={layoutStyles.texts}>
          <Text numberOfLines={1} style={textStyles.itemTitle}>
            {group.name}
          </Text>
          <Text style={textStyles.muted}>
            {`${summarizeItems(group.items.length)} · ${group.enabled ? 'bloqueado' : 'liberado'}`}
          </Text>
        </View>
        <SystemIcon name="chevron-right" size={18} color={colors.mutedInk} />
      </Pressable>
      <Switch
        accessibilityLabel={`Ativar grupo ${group.name}`}
        value={group.enabled}
        disabled={disabled}
        trackColor={{ false: colors.switchOff, true: colors.primary }}
        thumbColor={group.enabled ? colors.onPrimary : colors.switchThumb}
        onValueChange={() => onToggle(group)}
      />
    </View>
  )
}

const layoutStyles = StyleSheet.create({
  hit: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 44 },
  texts: { flex: 1, minWidth: 0, gap: 3 },
})

const useRowStyles = createThemedStyles((colors) => ({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 68, paddingVertical: 14 },
  divider: { borderBottomWidth: 1, borderBottomColor: colors.line },
  pressed: { opacity: 0.7 },
}))
