import type { NewBlockRule } from '@block-apps/api'
import {
  BROWSER_PROTECTION_TARGETS,
  type BlockRule,
  type PendingRuleChange,
  buildProtectionRule,
  readProtectionState,
} from '@block-apps/core'
import { Text, View } from 'react-native'
import { useCardStyles } from '../../../theme/useCardStyles'
import { useTextStyles } from '../../../theme/useTextStyles'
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
  const cardStyles = useCardStyles()
  const textStyles = useTextStyles()

  return (
    <View style={cardStyles.card}>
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
      <Text style={textStyles.muted}>{BROWSER_NOTICE}</Text>
    </View>
  )
}
