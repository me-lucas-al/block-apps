import { type BlockRule, isBlockedNow } from '@block-apps/core'

const MILLISECONDS_PER_MINUTE = 60_000
const MINUTES_PER_WEEK = 7 * 24 * 60

export function findNextChange(rule: BlockRule, now: Date): Date | null {
  const blockedNow = isBlockedNow(rule, now)
  const startOfMinute = Math.floor(now.getTime() / MILLISECONDS_PER_MINUTE) * MILLISECONDS_PER_MINUTE

  for (let minutesAhead = 1; minutesAhead <= MINUTES_PER_WEEK; minutesAhead += 1) {
    const moment = new Date(startOfMinute + minutesAhead * MILLISECONDS_PER_MINUTE)
    if (isBlockedNow(rule, moment) !== blockedNow) return moment
  }
  return null
}
