const LOCALE = 'pt-BR'
const MINUTE = 60_000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR
const MONTH = 30 * DAY
const YEAR = 365 * DAY

const UNITS: ReadonlyArray<readonly [Intl.RelativeTimeFormatUnit, number]> = [
  ['year', YEAR],
  ['month', MONTH],
  ['day', DAY],
  ['hour', HOUR],
  ['minute', MINUTE],
]

const relativeFormat = new Intl.RelativeTimeFormat(LOCALE, { numeric: 'always' })

export type LastSeenDescription = {
  readonly relative: string
  readonly absolute: string
}

function describeElapsedTime(elapsedMilliseconds: number): string {
  const unit = UNITS.find(([, duration]) => elapsedMilliseconds >= duration)
  if (!unit) return 'há menos de 1 minuto'
  const [unitName, duration] = unit
  return relativeFormat.format(-Math.floor(elapsedMilliseconds / duration), unitName)
}

export function describeLastSeen(
  lastSeen: string,
  now: Date,
  timeZone?: string,
): LastSeenDescription | null {
  const seenAt = new Date(lastSeen)
  if (Number.isNaN(seenAt.getTime())) return null
  const absoluteFormat = new Intl.DateTimeFormat(LOCALE, {
    dateStyle: 'long',
    timeStyle: 'short',
    timeZone,
  })
  return {
    relative: describeElapsedTime(now.getTime() - seenAt.getTime()),
    absolute: absoluteFormat.format(seenAt),
  }
}
