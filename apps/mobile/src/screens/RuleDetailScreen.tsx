import type { BlockRule, PendingRuleChange } from '@block-apps/core'
import { spacing } from '@block-apps/design'
import { Alert, Image, StyleSheet, Text, View } from 'react-native'
import { FormScreen } from '../components/layout/FormScreen'
import { PendingChangeBadge } from '../components/rules/list/PendingChangeBadge'
import { RuleSchedule } from '../components/rules/schedule/RuleSchedule'
import { Button } from '../components/ui/button/Button'
import { SystemIcon, type SystemIconName } from '../components/ui/SystemIcon'
import { createThemedStyles } from '../theme/createThemedStyles'
import { useTextStyles } from '../theme/useTextStyles'
import { useThemeColors } from '../theme/useThemeColors'

type RuleDetailScreenProps = {
  rule: BlockRule
  label: string
  iconUri?: string
  pendingChange: PendingRuleChange | undefined
  onRemove: (ruleId: string) => Promise<void>
  onCancelChange: (ruleId: string) => Promise<void>
  onBack: () => void
}

function targetKindLabel(targetType: BlockRule['targetType']): string {
  if (targetType === 'keyword') return 'Palavra de busca bloqueada'
  if (targetType === 'site') return 'Site bloqueado'
  return 'Aplicativo bloqueado'
}

function iconForTarget(targetType: BlockRule['targetType']): SystemIconName {
  if (targetType === 'keyword') return 'magnify'
  if (targetType === 'site') return 'web'
  return 'apps'
}

export function RuleDetailScreen(props: RuleDetailScreenProps) {
  const { rule, label, iconUri, pendingChange, onRemove, onCancelChange, onBack } = props
  const textStyles = useTextStyles()
  const colors = useThemeColors()
  const styles = useDetailStyles()

  const confirmRemove = () => {
    Alert.alert('Remover bloqueio?', `Remover "${label}" dos bloqueios ativos?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Remover', style: 'destructive', onPress: () => void onRemove(rule.id).then(onBack) },
    ])
  }

  return (
    <FormScreen title={label} onBack={onBack}>
      <View style={styles.identityRow}>
        {iconUri ? (
          <Image source={{ uri: iconUri }} style={styles.appIcon} />
        ) : (
          <SystemIcon name={iconForTarget(rule.targetType)} size={28} color={colors.primary} />
        )}
        <View style={layoutStyles.texts}>
          <Text style={textStyles.muted}>{targetKindLabel(rule.targetType)}</Text>
          <PendingChangeBadge pendingChange={pendingChange} />
        </View>
      </View>

      <View style={layoutStyles.section}>
        <Text style={textStyles.sectionTitle}>Horário</Text>
        <RuleSchedule rule={rule} />
      </View>

      <View style={layoutStyles.actions}>
        {pendingChange ? (
          <Button
            label="Cancelar remoção"
            variant="secondary"
            onPress={() => void onCancelChange(rule.id).then(onBack)}
          />
        ) : (
          <Button label="Remover bloqueio" variant="danger" onPress={confirmRemove} />
        )}
      </View>
    </FormScreen>
  )
}

const layoutStyles = StyleSheet.create({
  texts: { flex: 1, gap: 4 },
  section: { gap: spacing.sm, paddingTop: spacing.sm },
  actions: { marginTop: 'auto', gap: spacing.sm, paddingTop: spacing.xl },
})

const useDetailStyles = createThemedStyles((colors) => ({
  identityRow: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingBottom: 18, borderBottomWidth: 1, borderBottomColor: colors.line },
  appIcon: { width: 42, height: 42, borderRadius: 10 },
}))
