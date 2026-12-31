import type { BlockGroup } from '@block-apps/core'
import { spacing } from '@block-apps/design'
import { Alert, StyleSheet, Switch, Text, View } from 'react-native'
import { useCardStyles } from '../../theme/useCardStyles'
import { useTextStyles } from '../../theme/useTextStyles'
import { useThemeColors } from '../../theme/useThemeColors'
import { Button } from '../ui/button/Button'
import { Notice } from '../ui/Notice'

type BlockGroupsCardProps = {
  groups: readonly BlockGroup[]
  error: string | null
  busyGroupId: string | null
  onAddGroup: () => void
  onToggleGroup: (group: BlockGroup) => void
  onDeleteGroup: (groupId: string) => void
}

function summarizeItems(count: number): string {
  if (count === 0) return 'Sem itens'
  return count === 1 ? '1 item' : `${count} itens`
}

export function BlockGroupsCard(props: BlockGroupsCardProps) {
  const { groups, error, busyGroupId, onAddGroup, onToggleGroup, onDeleteGroup } = props
  const cardStyles = useCardStyles()
  const textStyles = useTextStyles()
  const colors = useThemeColors()

  const confirmDelete = (group: BlockGroup) => {
    Alert.alert('Excluir grupo?', `Remover "${group.name}" dos seus grupos de bloqueio?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: () => onDeleteGroup(group.id) },
    ])
  }

  return (
    <View style={cardStyles.card}>
      <View style={styles.header}>
        <Text style={textStyles.sectionTitle}>Grupos</Text>
        <Button label="Novo grupo" variant="secondary" onPress={onAddGroup} />
      </View>
      <Notice tone="danger" message={error} />
      {groups.length === 0 && (
        <Text style={textStyles.muted}>
          Crie grupos de apps ou sites para ativar e desativar na hora.
        </Text>
      )}
      {groups.map((group, index) => (
        <View key={group.id} style={index > 0 ? cardStyles.divider : undefined}>
          <View style={cardStyles.row}>
            <View style={cardStyles.rowTexts}>
              <Text style={textStyles.itemTitle}>{group.name}</Text>
              <Text style={textStyles.muted}>
                {`${summarizeItems(group.items.length)} · ${group.enabled ? 'Ativado' : 'Desativado'}`}
              </Text>
            </View>
            <View style={styles.controls}>
              <Switch
                accessibilityLabel={`Ativar grupo ${group.name}`}
                value={group.enabled}
                disabled={busyGroupId === group.id}
                trackColor={{ false: colors.controlLine, true: colors.primary }}
                thumbColor={colors.surface}
                onValueChange={() => onToggleGroup(group)}
              />
              <Button
                label="Excluir"
                variant="danger"
                disabled={busyGroupId === group.id}
                onPress={() => confirmDelete(group)}
              />
            </View>
          </View>
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md },
  controls: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
})
