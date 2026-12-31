import type { BlockGroup, BlockRule, NewBlockGroupInput, PendingRuleChange } from '@block-apps/core'
import type { NewBlockRule } from '@block-apps/api'
import type { InstalledApp } from '../../../modules/app-blocker'
import type { HomeOverlay } from '../../hooks/navigation/useHomeNavigation'
import { AddGroupScreen } from '../AddGroupScreen'
import { AddRuleScreen } from '../AddRuleScreen'
import { RuleDetailScreen } from '../RuleDetailScreen'

type AppHomeOverlaysProps = {
  overlay: HomeOverlay
  apps: readonly InstalledApp[]
  rules: readonly BlockRule[]
  pendingChanges: readonly PendingRuleChange[]
  labelForRule: (rule: BlockRule) => string
  onCreateRule: (rule: NewBlockRule) => Promise<void>
  onRemoveRule: (ruleId: string) => Promise<void>
  onCancelRuleChange: (ruleId: string) => Promise<void>
  onCreateGroup: (input: NewBlockGroupInput) => Promise<void>
  onUpdateGroup: (groupId: string, input: NewBlockGroupInput) => Promise<void>
  onDeleteGroup: (groupId: string) => Promise<void>
  onClose: () => void
}

export function AppHomeOverlays(props: AppHomeOverlaysProps) {
  const { overlay, apps, rules, pendingChanges, labelForRule, onClose } = props

  if (overlay.kind === 'newRule') {
    return <AddRuleScreen installedApps={apps} onSubmit={props.onCreateRule} onCancel={onClose} />
  }

  if (overlay.kind === 'groupForm') {
    const editingGroup: BlockGroup | undefined = overlay.group
    return (
      <AddGroupScreen
        installedApps={apps}
        initialGroup={editingGroup}
        onSubmit={(input) =>
          editingGroup ? props.onUpdateGroup(editingGroup.id, input) : props.onCreateGroup(input)
        }
        onDelete={props.onDeleteGroup}
        onCancel={onClose}
      />
    )
  }

  if (overlay.kind === 'ruleDetail') {
    const selectedRule = rules.find((rule) => rule.id === overlay.ruleId)
    if (!selectedRule) return null
    const iconUri =
      selectedRule.targetType === 'app'
        ? apps.find((app) => app.packageName === selectedRule.target)?.iconUri
        : undefined
    return (
      <RuleDetailScreen
        rule={selectedRule}
        label={labelForRule(selectedRule)}
        iconUri={iconUri}
        pendingChange={pendingChanges.find((change) => change.ruleId === selectedRule.id)}
        onRemove={props.onRemoveRule}
        onCancelChange={props.onCancelRuleChange}
        onBack={onClose}
      />
    )
  }

  return null
}
