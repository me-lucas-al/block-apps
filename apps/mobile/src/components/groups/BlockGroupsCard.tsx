import type { BlockGroup } from '@block-apps/core'
import { spacing } from '@block-apps/design'
import { Alert, StyleSheet, Text, View } from 'react-native'
import { useCardStyles } from '../../theme/useCardStyles'
import { useTextStyles } from '../../theme/useTextStyles'
import { Button } from '../ui/button/Button'
import { Notice } from '../ui/Notice'
import { BlockGroupRow } from './BlockGroupRow'

type BlockGroupsCardProps = {
  groups: readonly BlockGroup[]
  error: string | null
  busyGroupId: string | null
  onAddGroup: () => void
  onToggleGroup: (group: BlockGroup) => void
  onDeleteGroup: (groupId: string) => void
}

export function BlockGroupsCard(props: BlockGroupsCardProps) {
  const { groups, error, busyGroupId, onAddGroup, onToggleGroup, onDeleteGroup } = props
  const cardStyles = useCardStyles()
  const textStyles = useTextStyles()

  const confirmDelete = (group: BlockGroup) => {
    Alert.alert('Excluir grupo?', `Remover "${group.name}" dos seus grupos de bloqueio?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: () => onDeleteGroup(group.id) },
    ])
  }

  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <Text style={textStyles.sectionTitle}>Grupos</Text>
        <Button label="Novo grupo" icon="plus" variant="ghost" onPress={onAddGroup} />
      </View>
      <Notice tone="danger" message={error} />
      <View style={cardStyles.card}>
        {groups.length === 0 && (
          <Text style={textStyles.muted}>Toque em “Novo grupo” para juntar apps e sites.</Text>
        )}
        {groups.map((group, index) => (
          <View key={group.id} style={index > 0 ? cardStyles.divider : undefined}>
            <BlockGroupRow
              group={group}
              index={index}
              disabled={busyGroupId === group.id}
              onToggle={onToggleGroup}
              onDelete={confirmDelete}
            />
          </View>
        ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  section: { gap: spacing.sm },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md },
})
