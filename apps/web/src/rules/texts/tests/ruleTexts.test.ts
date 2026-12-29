import { describe, expect, it } from 'vitest'
import { describeDays } from '../describeDays'
import { describeRuleSchedule } from '../describeRuleSchedule'
import { describeRuleTarget } from '../describeRuleTarget'

describe('describeDays', () => {
  it.each([
    [[0, 1, 2, 3, 4, 5, 6], 'todos os dias'],
    [[1, 2, 3, 4, 5], 'seg a sex'],
    [[0, 6], 'sáb e dom'],
    [[0, 1, 3], 'seg, qua e dom'],
    [[2], 'ter'],
  ] as const)('reads %j as %s', (days, daysText) => {
    expect(describeDays(days)).toBe(daysText)
  })
})

describe('describeRuleSchedule', () => {
  it('presents the windows as allowed time', () => {
    const windows = [
      { days: [1, 2, 3, 4, 5], start: '12:00', end: '13:00' },
      { days: [6], start: '22:00', end: '01:30' },
    ] as const

    expect(describeRuleSchedule({ mode: 'schedule', windows })).toBe(
      'Liberado só seg a sex, das 12:00 às 13:00; sáb, das 22:00 às 01:30 do dia seguinte',
    )
  })

  it('tells that the rule blocks all the time', () => {
    expect(describeRuleSchedule({ mode: 'always', windows: [] })).toBe('Bloqueio o tempo todo')
  })
})

describe('describeRuleTarget', () => {
  it.each([
    ['app', 'com.instagram.android', 'Instagram'],
    ['app', 'com.example.unknown', 'com.example.unknown'],
    ['site', 'youtube.com', 'youtube.com'],
    ['keyword', 'adult-content', 'adult-content'],
    ['iosSelection', 'redes-sociais', 'redes-sociais'],
    ['protection', 'adult-content', 'Bloquear conteúdo adulto'],
    ['protection', 'ios-deny-app-removal', 'Impedir a remoção de apps'],
  ] as const)('names the %s target %s', (targetType, target, ruleName) => {
    expect(describeRuleTarget({ targetType, target })).toBe(ruleName)
  })
})
