import type { NewBlockRule } from '@block-apps/api'
import {
  BROWSER_PROTECTION_TARGETS,
  type BlockRule,
  type PendingRuleChange,
  buildProtectionRule,
  readProtectionState,
} from '@block-apps/core'
import { StyleSheet, Text, View } from 'react-native'
import { colors } from '../../../theme'
import { BrowserProtectionRow } from './BrowserProtectionRow'

const BROWSER_NOTICE =
  'Funciona no Google Chrome. O Samsung Internet aceita só o bloqueio de conteúdo adulto. ' +
  'Navegadores sem suporte ficam bloqueados enquanto a proteção estiver ligada.'

type BrowserProtectionsCardProps = {
  rules: readonly BlockRule[]
  pendingChanges: readonly PendingRuleChange[]
  onCreate: (rule: NewBlockRule) => void
  onRemove: (ruleId: string) => void
  onCancel: (ruleId: string) => void
}

export function BrowserProtectionsCard(props: BrowserProtectionsCardProps) {
  const { rules, pendingChanges, onCreate, onRemove, onCancel } = props

  return (
    <View style={styles.card}>
      {BROWSER_PROTECTION_TARGETS.map((target) => (
        <BrowserProtectionRow
          key={target}
          target={target}
          state={readProtectionState(target, rules, pendingChanges)}
          onTurnOn={() => onCreate(buildProtectionRule(target))}
          onRequestTurnOff={onRemove}
          onCancelTurnOff={onCancel}
        />
      ))}
      <Text style={styles.notice}>{BROWSER_NOTICE}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  card: { gap: 12, padding: 12, borderRadius: 8, backgroundColor: colors.surface },
  notice: { color: colors.muted, fontSize: 12 },
})
