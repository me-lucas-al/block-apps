import {
  BROWSER_PROTECTION_TEXTS,
  type BrowserProtectionTarget,
  type ProtectionState,
} from '@block-apps/core'
import { Text, View } from 'react-native'
import { useCardStyles } from '../../../theme/useCardStyles'
import { useTextStyles } from '../../../theme/useTextStyles'
import { Button } from '../../ui/button/Button'
import { BrowserProtectionBadge } from './BrowserProtectionBadge'

type BrowserProtectionRowProps = {
  target: BrowserProtectionTarget
  state: ProtectionState
  onTurnOn: () => void
  onRequestTurnOff: (ruleId: string) => void
  onCancelTurnOff: (ruleId: string) => void
}

export function BrowserProtectionRow(props: BrowserProtectionRowProps) {
  const { target, state, onTurnOn, onRequestTurnOff, onCancelTurnOff } = props
  const { title, description } = BROWSER_PROTECTION_TEXTS[target]
  const cardStyles = useCardStyles()
  const textStyles = useTextStyles()

  return (
    <View style={cardStyles.row}>
      <View style={cardStyles.rowTexts}>
        <Text style={textStyles.itemTitle}>{title}</Text>
        <Text style={textStyles.muted}>{description}</Text>
        <BrowserProtectionBadge state={state} />
      </View>
      {state.status === 'off' && (
        <Button label="Ligar" accessibilityLabel={`Ligar: ${title}`} onPress={onTurnOn} />
      )}
      {state.status === 'on' && (
        <Button
          label="Desligar"
          accessibilityLabel={`Desligar: ${title}`}
          variant="secondary"
          onPress={() => onRequestTurnOff(state.ruleId)}
        />
      )}
      {state.status === 'turningOff' && (
        <Button
          label="Manter ligada"
          accessibilityLabel={`Manter ligada: ${title}`}
          variant="secondary"
          onPress={() => onCancelTurnOff(state.ruleId)}
        />
      )}
    </View>
  )
}
