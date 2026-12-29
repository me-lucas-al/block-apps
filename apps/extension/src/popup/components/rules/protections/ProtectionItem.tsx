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
    <li className="rule rule--protection">
      <div>
        <strong>{title}</strong>
        <p className="rule__description">{description}</p>
        {state.status === 'on' && <span className="badge badge--primary">Ligada</span>}
        {state.status === 'turningOff' && (
          <span className="badge badge--opening">{describePendingChange(state.removal, new Date())}</span>
        )}
      </div>
      {state.status === 'off' && (
        <button type="button" className="button" aria-label={`Ligar: ${title}`} onClick={() => onTurnOn(target)}>
          Ligar
        </button>
      )}
      {state.status === 'on' && (
        <button type="button" className="button button--quiet" aria-label={`Desligar: ${title}`} onClick={() => onRequestTurnOff(state.ruleId)}>
          Desligar
        </button>
      )}
      {state.status === 'turningOff' && (
        <button type="button" className="button button--text" aria-label={`Manter ligada: ${title}`} onClick={() => onCancelTurnOff(state.removal.id)}>
          Manter ligada
        </button>
      )}
    </li>
  )
}
