import type { TimeWindow } from '@block-apps/core'
import { endsOnNextDay } from '../../../rules/texts/describeRuleSchedule'
import { TextField } from '../../forms/TextField'
import { DayToggles } from './DayToggles'

type WindowFieldsProps = {
  readonly window: TimeWindow
  readonly windowNumber: number
  readonly onWindowChange: (window: TimeWindow) => void
  readonly onRemove: () => void
}

export function WindowFields({ window, windowNumber, onWindowChange, onRemove }: WindowFieldsProps) {
  return (
    <fieldset className="window-fields">
      <legend>Horário liberado {windowNumber}</legend>
      <DayToggles days={window.days} onDaysChange={(days) => onWindowChange({ ...window, days })} />
      <div className="window-times">
        <TextField
          label="Das"
          type="time"
          value={window.start}
          onTextChange={(start) => onWindowChange({ ...window, start })}
        />
        <TextField
          label="Às"
          type="time"
          value={window.end}
          onTextChange={(end) => onWindowChange({ ...window, end })}
        />
        <button
          type="button"
          className="button button-quiet"
          aria-label={`Tirar o horário liberado ${windowNumber}`}
          onClick={onRemove}
        >
          Tirar
        </button>
      </div>
      {endsOnNextDay(window) && <p className="field-hint">Termina no dia seguinte.</p>}
    </fieldset>
  )
}
