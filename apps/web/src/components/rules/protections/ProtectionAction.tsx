type ProtectionActionProps = {
  readonly title: string
  readonly turnedOn: boolean
  readonly turningOff: boolean
  readonly busy: boolean
  readonly onTurnOn: () => void
  readonly onAskTurnOff: () => void
  readonly onCancelTurnOff: () => void
}

export function ProtectionAction(props: ProtectionActionProps) {
  if (props.turningOff) {
    return (
      <div className="rule__actions">
        <span className="switch__state">Ligada</span>
        <button
          type="button"
          className="button button--text"
          aria-label={`Cancelar pedido: ${props.title}`}
          aria-disabled={props.busy}
          onClick={props.onCancelTurnOff}
        >
          Cancelar pedido
        </button>
      </div>
    )
  }

  return (
    <div className="rule__actions">
      <button
        type="button"
        role="switch"
        className="switch"
        aria-checked={props.turnedOn}
        aria-label={props.title}
        aria-disabled={props.busy}
        onClick={props.turnedOn ? props.onAskTurnOff : props.onTurnOn}
      >
        <span aria-hidden="true">{props.turnedOn ? 'Ligada' : 'Desligada'}</span>
        <span className="switch__track" aria-hidden="true" />
      </button>
    </div>
  )
}
