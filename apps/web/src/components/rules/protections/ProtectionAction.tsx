type ProtectionActionProps = {
  readonly title: string
  readonly turnedOn: boolean
  readonly turningOff: boolean
  readonly busy: boolean
  readonly onTurnOn: () => void
  readonly onAskTurnOff: () => void
  readonly onCancelTurnOff: () => void
}

function chooseAction(props: ProtectionActionProps) {
  if (props.turningOff) return { label: 'Cancelar pedido', startAction: props.onCancelTurnOff }
  if (props.turnedOn) return { label: 'Desligar', startAction: props.onAskTurnOff }
  return { label: 'Ligar', startAction: props.onTurnOn }
}

export function ProtectionAction(props: ProtectionActionProps) {
  const { label, startAction } = chooseAction(props)

  return (
    <div className="rule__actions">
      <button
        type="button"
        className={props.turnedOn ? 'button button--text' : 'button button--quiet'}
        aria-label={`${label}: ${props.title}`}
        aria-disabled={props.busy}
        onClick={startAction}
      >
        {label}
      </button>
    </div>
  )
}
