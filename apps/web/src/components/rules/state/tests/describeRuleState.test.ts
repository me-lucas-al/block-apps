import type { BlockRule } from '@block-apps/core'
import { describe, expect, it } from 'vitest'
import { describeRuleState } from '../describeRuleState'

const WEDNESDAY_AT_LUNCH = new Date(2026, 11, 30, 12, 24)

function scheduledRule(start: string, end: string, days: BlockRule['windows'][number]['days']): BlockRule {
  return {
    id: 'site~youtube.com',
    targetType: 'site',
    target: 'youtube.com',
    mode: 'schedule',
    windows: [{ days, start, end }],
  }
}

describe('describeRuleState', () => {
  it('tells until when the rule is open', () => {
    const state = describeRuleState(scheduledRule('12:00', '13:00', [3]), WEDNESDAY_AT_LUNCH)

    expect(state).toEqual({ open: true, tileText: '13h', summary: 'livre até 13h' })
  })

  it('tells when a blocked rule opens later today', () => {
    const state = describeRuleState(scheduledRule('19:30', '21:00', [3]), WEDNESDAY_AT_LUNCH)

    expect(state.summary).toBe('bloqueado, abre às 19h30')
  })

  it('names the weekday when it only opens another day', () => {
    const state = describeRuleState(scheduledRule('10:00', '11:00', [6]), WEDNESDAY_AT_LUNCH)

    expect(state.summary).toBe('bloqueado, abre sábado às 10h')
  })

  it('says tomorrow when it opens on the next day', () => {
    const state = describeRuleState(scheduledRule('10:00', '11:00', [4]), WEDNESDAY_AT_LUNCH)

    expect(state.summary).toBe('bloqueado, abre amanhã às 10h')
  })

  it('knows a rule that never opens', () => {
    const rule: BlockRule = { ...scheduledRule('10:00', '11:00', []), mode: 'always', windows: [] }

    expect(describeRuleState(rule, WEDNESDAY_AT_LUNCH).summary).toBe('bloqueado o tempo todo')
  })

  it('joins windows that follow each other', () => {
    const rule = scheduledRule('12:00', '13:00', [3])
    const windows = [...rule.windows, { days: [3 as const], start: '13:00', end: '14:00' }]

    expect(describeRuleState({ ...rule, windows }, WEDNESDAY_AT_LUNCH).summary).toBe('livre até 14h')
  })
})

describe('describeRuleState across days', () => {
  it('keeps a window open past midnight', () => {
    const rule = scheduledRule('22:00', '02:00', [3])
    const lateNight = new Date(2026, 11, 30, 23, 30)

    expect(describeRuleState(rule, lateNight)).toEqual({
      open: true,
      tileText: '2h',
      summary: 'livre até amanhã às 2h',
    })
  })

  it('follows the later end of overlapping windows', () => {
    const rule = scheduledRule('12:00', '13:00', [3])
    const windows = [...rule.windows, { days: [3 as const], start: '12:15', end: '15:00' }]

    expect(describeRuleState({ ...rule, windows }, WEDNESDAY_AT_LUNCH).summary).toBe('livre até 15h')
  })

  it('gives the date when it only opens on the same weekday of the next week', () => {
    const state = describeRuleState(scheduledRule('10:00', '11:00', [3]), WEDNESDAY_AT_LUNCH)

    expect(state.summary).toBe('bloqueado, abre quarta-feira, 06/01, às 10h')
  })

  it('names the day when the open time ends days later', () => {
    const workDays = [3 as const, 4 as const, 5 as const]
    const longOpen = {
      ...scheduledRule('00:00', '23:59', workDays),
      windows: [
        { days: workDays, start: '00:00', end: '23:59' },
        { days: workDays, start: '23:00', end: '01:00' },
      ],
    }

    const state = describeRuleState(longOpen, WEDNESDAY_AT_LUNCH)

    expect(state).toEqual({ open: true, tileText: 'livre', summary: 'livre até sábado às 1h' })
  })
})
