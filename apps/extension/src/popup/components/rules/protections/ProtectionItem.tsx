import {
  BROWSER_PROTECTION_TEXTS,
  type BrowserProtectionTarget,
  type ProtectionState,
  describePendingChange,
} from '@block-apps/core'

type ProtectionItemProps = {
  target: BrowserProtectionTarget
  state: ProtectionState
  onTurnOn: (target: BrowserProtectionTarget) => void
  onRequestTurnOff: (ruleId: string) => void
  onCancelTurnOff: (changeId: string) => void
}

export function ProtectionItem(props: ProtectionItemProps) {
  const { target, state, onTurnOn, onRequestTurnOff, onCancelTurnOff } = props
  const { title, description } = BROWSER_PROTECTION_TEXTS[target]

  return (
    <li className="rule">
      <div>
        <strong>{title}</strong>
        <p className="hint">{description}</p>
        {state.status === 'turningOff' && (
          <p className="hint">{describePendingChange(state.removal, new Date())}</p>
        )}
      </div>
      {state.status === 'off' && (
        <button type="button" onClick={() => onTurnOn(target)}>
          Ligar
        </button>
      )}
      {state.status === 'on' && (
        <button type="button" className="secondary" onClick={() => onRequestTurnOff(state.ruleId)}>
          Desligar
        </button>
      )}
      {state.status === 'turningOff' && (
        <button type="button" className="secondary" onClick={() => onCancelTurnOff(state.removal.id)}>
          Cancelar
        </button>
      )}
    </li>
  )
}
