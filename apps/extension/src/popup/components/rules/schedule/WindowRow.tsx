import { type TimeWindow, toggleDay } from '@block-apps/core'
import { TextField } from '../../layout/TextField'
import { DayStrip } from './DayStrip'
import { DAY_LABELS } from './dayLabels'

const HOUR_MARKS = ['0h', '6h', '12h', '18h', '24h']

type WindowRowProps = {
  window: TimeWindow
  onChange: (window: TimeWindow) => void
  onRemove: () => void
}

export function WindowRow({ window, onChange, onRemove }: WindowRowProps) {
  return (
    <fieldset className="window">
      <legend className="visually-hidden">Horário permitido</legend>
      <div className="window__days">
        {DAY_LABELS.map(({ day, label, fullName }) => (
          <label key={day} className="day-toggle">
            <input
              type="checkbox"
              aria-label={fullName}
              checked={window.days.includes(day)}
              onChange={() => onChange({ ...window, days: toggleDay(window.days, day) })}
            />
            {label}
          </label>
        ))}
      </div>
      <div className="window__times">
        <TextField label="Abre às" type="time" required value={window.start}
          onTextChange={(start) => onChange({ ...window, start })} />
        <TextField label="Fecha às" type="time" required value={window.end}
          onTextChange={(end) => onChange({ ...window, end })} />
      </div>
      <div aria-hidden="true">
        <DayStrip window={window} />
        <div className="window__hours">
          {HOUR_MARKS.map((hourMark) => <span key={hourMark}>{hourMark}</span>)}
        </div>
      </div>
      <button type="button" className="button button--danger-text" onClick={onRemove}>
        Remover horário
      </button>
    </fieldset>
  )
}
