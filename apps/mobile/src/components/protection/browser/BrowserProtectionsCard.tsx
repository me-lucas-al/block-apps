import type { NewBlockRule } from '@block-apps/api'
import {
  BROWSER_PROTECTION_TARGETS,
  type BlockRule,
  type PendingRuleChange,
  buildProtectionRule,
  readProtectionState,
} from '@block-apps/core'
import { StyleSheet, Text, View } from 'react-native'
import { createThemedStyles } from '../../../theme/createThemedStyles'
import { useTextStyles } from '../../../theme/useTextStyles'
import { BrowserProtectionRow } from './BrowserProtectionRow'

type BrowserProtectionsCardProps = {
  rules: readonly BlockRule[]
  pendingChanges: readonly PendingRuleChange[]
  onCreate: (rule: NewBlockRule) => void
  onRemove: (ruleId: string) => void
  onCancel: (ruleId: string) => void
}

export function BrowserProtectionsCard(props: BrowserProtectionsCardProps) {
  const { rules, pendingChanges, onCreate, onRemove, onCancel } = props
  const textStyles = useTextStyles()
  const dividerStyles = useDividerStyles()
  const lastIndex = BROWSER_PROTECTION_TARGETS.length - 1

  return (
    <View style={styles.section}>
      <Text style={textStyles.sectionTitle}>Proteções</Text>
      <View>
        {BROWSER_PROTECTION_TARGETS.map((target, index) => (
          <View key={target} style={index < lastIndex ? dividerStyles.item : undefined}>
            <BrowserProtectionRow
              target={target}
              state={readProtectionState(target, rules, pendingChanges)}
              onTurnOn={() => onCreate(buildProtectionRule(target))}
              onRequestTurnOff={onRemove}
              onCancelTurnOff={onCancel}
            />
          </View>
        ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  section: { gap: 8, marginTop: 4 },
})

const useDividerStyles = createThemedStyles((colors) => ({
  item: { borderBottomWidth: 1, borderBottomColor: colors.line },
}))
