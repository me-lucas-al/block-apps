import type { TimeWindow } from '@block-apps/core'
import { buildWeekSegments } from './buildWeekSegments'
import { DayStrip } from './DayStrip'

const HOUR_MARKS = ['0h', '6h', '12h', '18h', '24h']

type WeekStripsProps = {
  readonly windows: readonly TimeWindow[]
}

export function WeekStrips({ windows }: WeekStripsProps) {
  return (
    <div className="week">
      {buildWeekSegments(windows).map(({ day, label, segments }) => (
        <div key={day} className="week__day">
          <span className="week__label">{label}</span>
          <DayStrip segments={segments} />
        </div>
      ))}
      <div className="week__hours">
        {HOUR_MARKS.map((hourMark) => (
          <span key={hourMark}>{hourMark}</span>
        ))}
      </div>
    </div>
  )
}
