import type { BlockGroup } from '@block-apps/core'
import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { GroupListRow } from '../../components/groups/GroupListRow'
import { HomeFooter } from '../../components/home/HomeFooter'
import { Notice } from '../../components/ui/Notice'
import type { SystemIconName } from '../../components/ui/SystemIcon'
import { useScreenLayout } from '../../theme/useScreenLayout'
import { useTextStyles } from '../../theme/useTextStyles'
import { useThemeColors } from '../../theme/useThemeColors'

const GROUP_ICONS: readonly SystemIconName[] = [
  'account-group-outline',
  'play-circle-outline',
  'gamepad-variant-outline',
  'web',
]

type GroupsTabScreenProps = {
  groups: readonly BlockGroup[]
  error: string | null
  busyGroupId: string | null
  onAddGroup: () => void
  onEditGroup: (group: BlockGroup) => void
  onToggleGroup: (group: BlockGroup) => void
}

export function GroupsTabScreen(props: GroupsTabScreenProps) {
  const { groups, error, busyGroupId, onAddGroup, onEditGroup, onToggleGroup } = props
  const layout = useScreenLayout()
  const textStyles = useTextStyles()
  const colors = useThemeColors()

  return (
    <View style={layoutStyles.screen}>
      <ScrollView contentContainerStyle={[layoutStyles.content, layout.containerStyle]}>
        <View style={layoutStyles.top}>
          <Text accessibilityRole="header" style={textStyles.screenTitle}>
            Grupos
          </Text>
        </View>
        <Notice tone="danger" message={error} />
        {groups.length === 0 ? (
          <Text style={textStyles.muted}>
            Nenhum grupo criado ainda. Toque em “Novo grupo” para juntar apps e sites.
          </Text>
        ) : (
          <View>
            {groups.map((group, index) => (
              <GroupListRow
                key={group.id}
                group={group}
                iconName={GROUP_ICONS[index % GROUP_ICONS.length] ?? 'layers-outline'}
                disabled={busyGroupId === group.id}
                showDivider={index < groups.length - 1}
                onEdit={onEditGroup}
                onToggle={onToggleGroup}
              />
            ))}
          </View>
        )}
        <Text style={[textStyles.muted, { color: colors.mutedInk }]}>
          Toque em um grupo para editar itens ou excluir. As chaves ligam e desligam na hora.
        </Text>
      </ScrollView>
      <HomeFooter addLabel="Novo grupo" onAdd={onAddGroup} hideTopBorder />
    </View>
  )
}

const layoutStyles = StyleSheet.create({
  screen: { flex: 1 },
  content: { flexGrow: 1, gap: 18, paddingVertical: 24 },
  top: { minHeight: 46, justifyContent: 'center' },
})
