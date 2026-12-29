import type { TimeWindow } from '../../rules/blockRule'
import { describeWindowDays } from './describeWindowDays'

export function describeTimeWindow(window: TimeWindow): string {
  const endsNextDay = window.end <= window.start ? ' do dia seguinte' : ''
  return `${describeWindowDays(window.days)}, ${window.start} às ${window.end}${endsNextDay}`
}
