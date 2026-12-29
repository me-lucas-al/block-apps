import { Text, View } from 'react-native'
import { useStrictMode } from '../../../hooks/rules/useStrictMode'
import { useCardStyles } from '../../../theme/useCardStyles'
import { useTextStyles } from '../../../theme/useTextStyles'
import { PendingChangeBadge } from '../../rules/list/PendingChangeBadge'
import { Notice } from '../../ui/Notice'
import { StrictModeActions } from './StrictModeActions'
import {
  STRICT_MODE_DESCRIPTION,
  STRICT_MODE_NEEDS_ACCEPTANCE,
  STRICT_MODE_TITLE,
} from './strictModeTexts'

export function StrictModeCard() {
  const strictMode = useStrictMode()
  const cardStyles = useCardStyles()
  const textStyles = useTextStyles()
  const { available, state, error } = strictMode
  if (!available || !state) return null

  return (
    <View style={cardStyles.card}>
      <Text style={textStyles.itemTitle}>{STRICT_MODE_TITLE}</Text>
      <Text style={textStyles.muted}>{STRICT_MODE_DESCRIPTION}</Text>
      {state.status === 'needsAcceptance' && (
        <Notice tone="warning" message={STRICT_MODE_NEEDS_ACCEPTANCE} />
      )}
      {state.status === 'turningOff' && <PendingChangeBadge pendingChange={state.removal} />}
      <StrictModeActions strictMode={strictMode} />
      <Notice tone="danger" message={error} />
    </View>
  )
}
