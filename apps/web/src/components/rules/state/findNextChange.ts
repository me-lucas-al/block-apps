import { type BlockRule, isBlockedNow, parseTimeOfDay, type TimeWindow } from '@block-apps/core'

const DAYS_TO_SEARCH = 8

function listBoundaries(windows: readonly TimeWindow[], now: Date): Date[] {
  const daysAheadList = Array.from({ length: DAYS_TO_SEARCH + 1 }, (_, daysAhead) => daysAhead)

  return daysAheadList.flatMap((daysAhead) =>
    windows.flatMap(({ start, end }) =>
      [start, end].map((timeOfDay) => {
        const minutes = parseTimeOfDay(timeOfDay)
        const day = now.getDate() + daysAhead
        return new Date(now.getFullYear(), now.getMonth(), day, Math.floor(minutes / 60), minutes % 60)
      }),
    ),
  )
}

export function findNextChange(rule: BlockRule, now: Date): Date | null {
  if (rule.mode === 'always') return null

  const blockedNow = isBlockedNow(rule, now)
  const upcoming = listBoundaries(rule.windows, now)
    .filter((moment) => moment > now)
    .sort((first, second) => first.getTime() - second.getTime())

  return upcoming.find((moment) => isBlockedNow(rule, moment) !== blockedNow) ?? null
}
