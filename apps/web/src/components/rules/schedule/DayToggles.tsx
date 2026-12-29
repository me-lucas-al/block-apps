import { type DayOfWeek, toggleDay } from '@block-apps/core'
import { DAYS_FROM_MONDAY } from '../../schedule/daysFromMonday'

type DayTogglesProps = {
  readonly days: readonly DayOfWeek[]
  readonly onDaysChange: (days: readonly DayOfWeek[]) => void
}

export function DayToggles({ days, onDaysChange }: DayTogglesProps) {
  return (
    <div className="day-toggles">
      {DAYS_FROM_MONDAY.map(({ day, label, fullName }) => (
        <label key={day} className="day-toggle">
          <input
            type="checkbox"
            aria-label={fullName}
            checked={days.includes(day)}
            onChange={() => onDaysChange(toggleDay(days, day))}
          />
          <span aria-hidden="true">{label}</span>
        </label>
      ))}
    </div>
  )
}
