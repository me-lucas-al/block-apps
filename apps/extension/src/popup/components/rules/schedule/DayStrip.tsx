import { type TimeWindow, buildDaySegments } from '@block-apps/core'

const MINUTES_PER_DAY = 24 * 60
const STRIP_HEIGHT = 10

type DayStripProps = {
  readonly window: Pick<TimeWindow, 'start' | 'end'>
}

export function DayStrip({ window }: DayStripProps) {
  const openSegments = window.start && window.end ? buildDaySegments(window) : []

  return (
    <svg
      className="day-strip"
      viewBox={`0 0 ${MINUTES_PER_DAY} ${STRIP_HEIGHT}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <rect className="day-strip__shut" width={MINUTES_PER_DAY} height={STRIP_HEIGHT} />
      {openSegments.map(({ startMinute, endMinute }) => (
        <rect
          key={startMinute}
          className="day-strip__open"
          x={startMinute}
          width={endMinute - startMinute}
          height={STRIP_HEIGHT}
        />
      ))}
    </svg>
  )
}
