import type { DaySegment } from '@block-apps/core'

const MINUTES_PER_DAY = 24 * 60
const STRIP_HEIGHT = 10

type DayStripProps = {
  readonly segments: readonly DaySegment[]
}

export function DayStrip({ segments }: DayStripProps) {
  return (
    <svg
      className="day-strip"
      viewBox={`0 0 ${MINUTES_PER_DAY} ${STRIP_HEIGHT}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <rect className="day-strip__shut" width={MINUTES_PER_DAY} height={STRIP_HEIGHT} />
      {segments.map(({ startMinute, endMinute }, position) => (
        <rect
          key={position}
          className="day-strip__open"
          x={startMinute}
          width={endMinute - startMinute}
          height={STRIP_HEIGHT}
        />
      ))}
    </svg>
  )
}
