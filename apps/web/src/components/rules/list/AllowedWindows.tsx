import { buildDaySegments, describeTimeWindow, type TimeWindow } from '@block-apps/core'
import { DayStrip } from '../../schedule/DayStrip'

type AllowedWindowsProps = {
  readonly windows: readonly TimeWindow[]
}

export function AllowedWindows({ windows }: AllowedWindowsProps) {
  return (
    <ul className="allowed-windows">
      {windows.map((window, position) => (
        <li key={position}>
          <p className="muted">Liberado {describeTimeWindow(window)}</p>
          <DayStrip segments={buildDaySegments(window)} />
        </li>
      ))}
    </ul>
  )
}
