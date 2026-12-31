import {
  ADULT_CONTENT_TARGET,
  type BrowserProtectionTarget,
  type ProtectionState,
} from '@block-apps/core'
import { Switch, Text, View } from 'react-native'
import { createThemedStyles } from '../../../theme/createThemedStyles'
import { useTextStyles } from '../../../theme/useTextStyles'
import { useThemeColors } from '../../../theme/useThemeColors'
import { Button } from '../../ui/button/Button'
import { SystemIcon } from '../../ui/SystemIcon'
import { BrowserProtectionBadge } from './BrowserProtectionBadge'

const CLEAR_TITLES: Readonly<Record<BrowserProtectionTarget, string>> = {
  'adult-content': 'Bloquear conteúdo adulto',
  'private-browsing': 'Bloquear aba anônima',
}

type BrowserProtectionRowProps = {
  target: BrowserProtectionTarget
  state: ProtectionState
  onTurnOn: () => void
  onRequestTurnOff: (ruleId: string) => void
  onCancelTurnOff: (ruleId: string) => void
}

export function BrowserProtectionRow(props: BrowserProtectionRowProps) {
  const { target, state, onTurnOn, onRequestTurnOff, onCancelTurnOff } = props
  const title = CLEAR_TITLES[target]
  const isAdult = target === ADULT_CONTENT_TARGET
  const colors = useThemeColors()
  const styles = useRowStyles()
  const textStyles = useTextStyles()
  const isSwitchOn = state.status === 'on'
  const iconColor = isSwitchOn ? colors.primary : colors.mutedInk

  return (
    <View style={styles.row}>
      <SystemIcon name={isAdult ? 'shield-alert-outline' : 'incognito'} size={21} color={iconColor} />
      <View style={styles.texts}>
        <Text style={textStyles.itemTitle}>{title}</Text>
        {state.status === 'turningOff' ? (
          <BrowserProtectionBadge state={state} />
        ) : (
          <Text style={textStyles.muted}>{isSwitchOn ? 'Bloqueado' : 'Permitido'}</Text>
        )}
      </View>
      {state.status === 'turningOff' ? (
        <Button
          label="Manter bloqueado"
          accessibilityLabel={`Manter bloqueado: ${title}`}
          variant="secondary"
          onPress={() => onCancelTurnOff(state.ruleId)}
        />
      ) : (
        <Switch
          accessibilityLabel={`${isSwitchOn ? 'Desligar' : 'Ligar'}: ${title}`}
          value={isSwitchOn}
          trackColor={{ false: colors.switchOff, true: colors.primary }}
          thumbColor={isSwitchOn ? colors.onPrimary : colors.switchThumb}
          onValueChange={() => (isSwitchOn ? onRequestTurnOff(state.ruleId) : onTurnOn())}
        />
      )}
    </View>
  )
}

const useRowStyles = createThemedStyles(() => ({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    minHeight: 58,
    paddingVertical: 12,
  },
  texts: { flex: 1, minWidth: 0, gap: 3 },
}))
