import {
  buildDaySegments,
  isBlockedNow,
  type BlockGroup,
  type BlockRule,
  type DayOfWeek,
  type DaySegment,
} from '@block-apps/core'

export type NextOpeningNotice = {
  readonly prefix: string
  readonly highlight: string
  readonly suffix: string
}

export type HomeStatusSummary = {
  readonly headline: string
  readonly nextOpening: NextOpeningNotice | null
  readonly openingSegments: readonly DaySegment[]
  readonly nowMinute: number
}

function formatHour(totalMinutes: number): string {
  const hour = Math.floor(totalMinutes / 60) % 24
  const minute = totalMinutes % 60
  if (minute === 0) return `${hour}h`
  return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`
}

function formatGroupsPart(count: number): string {
  return count === 1 ? '1 grupo' : `${count} grupos`
}

function buildHeadline(blockedLabels: readonly string[], activeGroups: number, hasAnyRules: boolean): string {
  const rulesCount = blockedLabels.length
  if (rulesCount === 0 && activeGroups === 0) {
    return hasAnyRules ? 'Tudo liberado agora' : 'Nenhum bloqueio ativo'
  }
  if (rulesCount === 0) return `${formatGroupsPart(activeGroups)} ${activeGroups === 1 ? 'bloqueado' : 'bloqueados'}`
  const first = blockedLabels[0]
  if (rulesCount === 1 && activeGroups === 0) return `${first} bloqueado`
  if (rulesCount === 1) return `${first} e ${formatGroupsPart(activeGroups)} bloqueados`
  if (activeGroups === 0) return `${first} e mais ${rulesCount - 1} bloqueios`
  return `${rulesCount} bloqueios e ${formatGroupsPart(activeGroups)}`
}

type TaggedSegment = DaySegment & { readonly label: string }

function collectTodaySegments(
  rules: readonly BlockRule[],
  day: DayOfWeek,
  labelForRule: (rule: BlockRule) => string,
): TaggedSegment[] {
  const segments: TaggedSegment[] = []
  for (const rule of rules) {
    if (rule.mode !== 'schedule') continue
    for (const window of rule.windows) {
      if (!window.days.includes(day)) continue
      for (const segment of buildDaySegments(window)) segments.push({ ...segment, label: labelForRule(rule) })
    }
  }
  return segments.sort((a, b) => a.startMinute - b.startMinute)
}

function findNextOpening(segments: readonly TaggedSegment[], nowMinute: number): NextOpeningNotice | null {
  const active = segments.find((seg) => nowMinute >= seg.startMinute && nowMinute < seg.endMinute)
  if (active) {
    const start = formatHour(active.startMinute)
    const end = formatHour(active.endMinute)
    return { prefix: `${active.label} `, highlight: `liberado das ${start} às ${end}`, suffix: ` · bloqueia às ${end}` }
  }
  const upcoming = segments.find((seg) => seg.startMinute > nowMinute)
  if (!upcoming) return null
  return {
    prefix: `${upcoming.label} `,
    highlight: `libera das ${formatHour(upcoming.startMinute)} às ${formatHour(upcoming.endMinute)}`,
    suffix: ' · bloqueado agora',
  }
}

export function summarizeHomeStatus(
  rules: readonly BlockRule[],
  groups: readonly BlockGroup[],
  labelForRule: (rule: BlockRule) => string,
  now: Date = new Date(),
): HomeStatusSummary {
  const userRules = rules.filter((rule) => rule.targetType !== 'protection')
  const blockedLabels = userRules.filter((rule) => isBlockedNow(rule, now)).map(labelForRule)
  const activeGroups = groups.filter((group) => group.enabled).length
  const nowMinute = now.getHours() * 60 + now.getMinutes()
  const segments = collectTodaySegments(userRules, now.getDay() as DayOfWeek, labelForRule)
  return {
    headline: buildHeadline(blockedLabels, activeGroups, userRules.length > 0 || groups.length > 0),
    nextOpening: findNextOpening(segments, nowMinute),
    openingSegments: segments,
    nowMinute,
  }
}
