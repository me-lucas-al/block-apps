import type { TimeWindow } from '@block-apps/core'
import { TextField } from '../../forms/fields/TextField'
import { DayToggles } from './DayToggles'

type WindowFieldsProps = {
  readonly window: TimeWindow
  readonly windowNumber: number
  readonly onWindowChange: (window: TimeWindow) => void
  readonly onRemove: () => void
}

function endsOnNextDay({ start, end }: TimeWindow): boolean {
  return start !== '' && end !== '' && start > end
}

export function WindowFields({ window, windowNumber, onWindowChange, onRemove }: WindowFieldsProps) {
  return (
    <fieldset className="window">
      <legend className="visually-hidden">Horário liberado {windowNumber}</legend>
      <div className="window__heading">
        <span className="field__label" aria-hidden="true">
          Horário liberado {windowNumber}
        </span>
        <button
          type="button"
          className="button button--danger-text"
          aria-label={`Remover horário ${windowNumber}`}
          onClick={onRemove}
        >
          Remover
        </button>
      </div>
      <DayToggles days={window.days} onDaysChange={(days) => onWindowChange({ ...window, days })} />
      <div className="window__times">
        <TextField
          label="Abre às"
          type="time"
          value={window.start}
          onTextChange={(start) => onWindowChange({ ...window, start })}
        />
        <TextField
          label="Fecha às"
          type="time"
          value={window.end}
          onTextChange={(end) => onWindowChange({ ...window, end })}
        />
      </div>
      {endsOnNextDay(window) && <p className="field__hint">Fecha no dia seguinte.</p>}
    </fieldset>
  )
}
