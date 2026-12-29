import type { TimeWindow } from '@block-apps/core'
import { buildWeekSegments } from './buildWeekSegments'
import { DayStrip } from './DayStrip'

const HOUR_MARKS = ['0h', '6h', '12h', '18h', '24h']

type WeekStripsProps = {
  readonly windows: readonly TimeWindow[]
  readonly markedMoment?: Date
}

function readMinuteOfDay(moment: Date): number {
  return moment.getHours() * 60 + moment.getMinutes()
}

export function WeekStrips({ windows, markedMoment }: WeekStripsProps) {
  return (
    <div className="week">
      {buildWeekSegments(windows).map(({ day, label, segments }) => {
        const isMarkedDay = day === markedMoment?.getDay()
        return (
          <div key={day} className="week__day" data-today={isMarkedDay ? '' : undefined}>
            <span className="week__label">{label}</span>
            <DayStrip
              segments={segments}
              markedMinute={markedMoment && isMarkedDay ? readMinuteOfDay(markedMoment) : undefined}
            />
          </div>
        )
      })}
      <div className="week__hours">
        {HOUR_MARKS.map((hourMark) => (
          <span key={hourMark}>{hourMark}</span>
        ))}
      </div>
    </div>
  )
}
