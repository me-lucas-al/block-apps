import type { BlockRule } from '@block-apps/core'
import { StyleSheet, View } from 'react-native'
import { BottomMenu } from '../../components/navigation/BottomMenu'
import { useInstalledApps } from '../../hooks/device/useInstalledApps'
import { useBlockGroups } from '../../hooks/groups/useBlockGroups'
import { useHomeNavigation } from '../../hooks/navigation/useHomeNavigation'
import { useAppCatalog } from '../../hooks/rules/useAppCatalog'
import { useBlockRules } from '../../hooks/rules/useBlockRules'
import { describeRuleTarget } from '../../rules/describeRuleTarget'
import { AccountScreen } from '../account/AccountScreen'
import { GroupsTabScreen } from '../groups/GroupsTabScreen'
import { AppHomeOverlays } from './AppHomeOverlays'
import { HomeTabContent } from './HomeTabContent'

type AppHomeScreenProps = {
  email: string
  syncFailure: string | null
}

export function AppHomeScreen({ email, syncFailure }: AppHomeScreenProps) {
  const blockRules = useBlockRules()
  const blockGroups = useBlockGroups()
  const apps = useInstalledApps()
  const { labelFor } = useAppCatalog(apps)
  const nav = useHomeNavigation()
  const labelForRule = (rule: BlockRule) => describeRuleTarget(rule, labelFor)

  if (nav.overlay.kind !== 'none') {
    return (
      <AppHomeOverlays
        overlay={nav.overlay}
        apps={apps}
        rules={blockRules.rules}
        pendingChanges={blockRules.pendingChanges}
        labelForRule={labelForRule}
        onCreateRule={blockRules.create}
        onRemoveRule={blockRules.requestRemoval}
        onCancelRuleChange={blockRules.cancelChange}
        onCreateGroup={blockGroups.createGroup}
        onUpdateGroup={blockGroups.updateGroup}
        onDeleteGroup={blockGroups.deleteGroup}
        onClose={nav.closeOverlay}
      />
    )
  }

  return (
    <View style={styles.container}>
      {nav.activeTab === 'home' && (
        <HomeTabContent
          blockRules={blockRules}
          groups={blockGroups.groups}
          apps={apps}
          syncFailure={syncFailure}
          labelForRule={labelForRule}
          onOpenRuleDetail={nav.openRuleDetail}
          onOpenNewRule={nav.openNewRule}
        />
      )}
      {nav.activeTab === 'groups' && (
        <GroupsTabScreen
          groups={blockGroups.groups}
          error={blockGroups.error}
          busyGroupId={blockGroups.busyGroupId}
          onAddGroup={nav.openNewGroup}
          onEditGroup={nav.openEditGroup}
          onToggleGroup={(group) => void blockGroups.toggleGroup(group)}
        />
      )}
      {nav.activeTab === 'profile' && <AccountScreen email={email} />}
      <BottomMenu activeTab={nav.activeTab} onSelectTab={nav.selectTab} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1 },
})
