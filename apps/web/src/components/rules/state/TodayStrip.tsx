import type { TimeWindow } from '@block-apps/core'
import { buildWeekSegments } from '../../schedule/buildWeekSegments'
import { DayStrip } from '../../schedule/DayStrip'

const MINUTES_PER_DAY = 24 * 60

type TodayStripProps = {
  readonly windows: readonly TimeWindow[]
  readonly now: Date
  readonly markNow?: boolean
}

function toDayPercentage(now: Date): string {
  return `${((now.getHours() * 60 + now.getMinutes()) / MINUTES_PER_DAY) * 100}%`
}

export function TodayStrip({ windows, now, markNow = false }: TodayStripProps) {
  const today = buildWeekSegments(windows).find(({ day }) => day === now.getDay())

  return (
    <span className="today-strip">
      <DayStrip segments={today?.segments ?? []} />
      {markNow && <span className="today-strip__now" style={{ left: toDayPercentage(now) }} />}
    </span>
  )
}
