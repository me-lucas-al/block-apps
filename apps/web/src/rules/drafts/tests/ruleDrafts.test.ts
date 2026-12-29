import { BLANK_WINDOW, type RuleSchedule, type TimeWindow } from '@block-apps/core'
import { describe, expect, it } from 'vitest'
import { buildRuleFromDraft } from '../buildRuleFromDraft'
import { buildScheduleUpdate } from '../buildScheduleUpdate'
import { startScheduleFromRule } from '../initialSchedule'

const EVENING_WINDOW: TimeWindow = { days: [1, 2, 3, 4, 5], start: '18:00', end: '20:00' }
const ALWAYS: RuleSchedule = { mode: 'always', windows: [EVENING_WINDOW] }

function scheduleWith(changes: Partial<TimeWindow>): RuleSchedule {
  return { mode: 'schedule', windows: [{ ...EVENING_WINDOW, ...changes }] }
}

describe('buildRuleFromDraft', () => {
  it.each([
    ['app', 'https://play.google.com/store/apps/details?id=com.whatsapp', 'com.whatsapp'],
    ['app', 'com.miHoYo.GenshinImpact', 'com.miHoYo.GenshinImpact'],
    ['site', 'https://www.YouTube.com/watch', 'youtube.com'],
    ['keyword', '  Aposta ONLINE! ', 'aposta online'],
  ] as const)('normalizes the %s target %s', (kind, typedTarget, target) => {
    expect(buildRuleFromDraft({ kind, target: typedTarget, schedule: ALWAYS })).toEqual({
      targetType: kind,
      target,
      mode: 'always',
      windows: [],
    })
  })

  it('keeps the allowed windows of a scheduled rule', () => {
    const schedule = scheduleWith({})

    expect(buildRuleFromDraft({ kind: 'site', target: 'x.com', schedule }).windows).toEqual(
      schedule.windows,
    )
  })

  it.each([
    ['app', 'instagram', 'invalid-app'],
    ['app', '', 'invalid-app'],
    ['site', 'nope', 'invalid-site'],
    ['keyword', '!', 'invalid-keyword'],
  ] as const)('refuses the %s target "%s"', (kind, target, problem) => {
    expect(() => buildRuleFromDraft({ kind, target, schedule: ALWAYS })).toThrow(
      expect.objectContaining({ problem }),
    )
  })
})

describe('buildScheduleUpdate', () => {
  it('drops the windows when the rule blocks all the time', () => {
    expect(buildScheduleUpdate(ALWAYS)).toEqual({ mode: 'always', windows: [] })
  })

  it.each([
    ['no-windows', { mode: 'schedule', windows: [] }],
    ['no-days', scheduleWith({ days: [] })],
    ['invalid-time', scheduleWith({ start: '' })],
    ['empty-window', scheduleWith({ end: '18:00' })],
  ] as const)('refuses a schedule with %s', (problem, schedule) => {
    expect(() => buildScheduleUpdate(schedule)).toThrow(expect.objectContaining({ problem }))
  })
})

describe('startScheduleFromRule', () => {
  it('opens one blank window when the rule has none', () => {
    expect(startScheduleFromRule({ mode: 'always', windows: [] })).toEqual({
      mode: 'always',
      windows: [BLANK_WINDOW],
    })
  })

  it('refuses to save a window that was left blank', () => {
    const untouchedSchedule: RuleSchedule = { mode: 'schedule', windows: [BLANK_WINDOW] }
    expect(() => buildScheduleUpdate(untouchedSchedule)).toThrow()
  })
})
