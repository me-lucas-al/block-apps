import { Alert } from 'react-native'
import type { useStrictMode } from '../../../hooks/rules/useStrictMode'
import { Button } from '../../ui/button/Button'
import { STRICT_MODE_WARNING_MESSAGE, STRICT_MODE_WARNING_TITLE } from './strictModeTexts'

type StrictModeActionsProps = {
  strictMode: ReturnType<typeof useStrictMode>
}

export function StrictModeActions({ strictMode }: StrictModeActionsProps) {
  const { state, busy } = strictMode
  if (!state) return null

  const askBeforeTurningOn = () => {
    Alert.alert(STRICT_MODE_WARNING_TITLE, STRICT_MODE_WARNING_MESSAGE, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Ligar mesmo assim', style: 'destructive', onPress: () => void strictMode.turnOn() },
    ])
  }

  return (
    <>
      {state.status === 'off' && <Button label="Ligar" disabled={busy} onPress={askBeforeTurningOn} />}
      {state.status === 'needsAcceptance' && (
        <Button label="Confirmar neste aparelho" disabled={busy} onPress={askBeforeTurningOn} />
      )}
      {(state.status === 'needsAcceptance' || state.status === 'on') && (
        <Button
          label="Pedir para desligar"
          variant="secondary"
          disabled={busy}
          onPress={() => void strictMode.requestTurnOff()}
        />
      )}
      {state.status === 'turningOff' && (
        <Button
          label="Cancelar o desligamento"
          variant="secondary"
          disabled={busy}
          onPress={() => void strictMode.cancelTurnOff()}
        />
      )}
    </>
  )
}
