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

    expect(state).toEqual({ open: true, changeTime: '13h', summary: 'livre até 13h' })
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
