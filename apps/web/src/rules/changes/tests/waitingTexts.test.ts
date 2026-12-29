import type { BlockRule, PendingRuleChange, RuleSchedule } from '@block-apps/core'
import { describe, expect, it } from 'vitest'
import { describePendingRequest } from '../describePendingRequest'
import { describeRemovalOutcome, describeUpdateOutcome } from '../describeRequestOutcome'
import { describeScheduleForecast } from '../describeScheduleForecast'

const NOW = new Date(2026, 11, 29, 14, 0)
const TOMORROW = new Date(2026, 11, 30, 13, 30).toISOString()
const EVENING = { days: [1], start: '18:00', end: '20:00' } as const
const RULE: BlockRule = {
  id: 'site~x.com',
  targetType: 'site',
  target: 'x.com',
  mode: 'schedule',
  windows: [EVENING],
}
const REMOVAL: PendingRuleChange = {
  id: RULE.id,
  ruleId: RULE.id,
  kind: 'delete',
  mode: null,
  windows: null,
  effectiveAt: TOMORROW,
}

describe('describePendingRequest', () => {
  it('shows the remaining time and the moment of the removal', () => {
    expect(describePendingRequest(REMOVAL, NOW)).toBe(
      'Remoção em 23h 30min, 30/12 às 13:30. Até lá, a regra atual vale.',
    )
  })

  it('shows what the rule will become', () => {
    const update: PendingRuleChange = { ...REMOVAL, kind: 'update', mode: 'schedule', windows: [EVENING] }

    expect(describePendingRequest(update, NOW)).toContain(
      'Vai ficar: Liberado só seg, das 18:00 às 20:00.',
    )
  })

  it('tells that the wait is over', () => {
    expect(describePendingRequest(REMOVAL, new Date(TOMORROW))).toContain('A espera acabou')
  })
})

describe('request outcomes', () => {
  it('tells until when the block stays after a removal request', () => {
    expect(describeRemovalOutcome('x.com', REMOVAL, NOW)).toBe(
      'Remoção pedida: x.com. O bloqueio continua até 30/12 às 13:30 (daqui a 23h 30min).',
    )
    expect(describeRemovalOutcome('x.com', REMOVAL, new Date(TOMORROW))).toBe('Regra removida: x.com.')
  })

  it('separates a change that already applies from one that waits', () => {
    const applied = describeUpdateOutcome('x.com', { status: 'applied', rule: RULE }, undefined, NOW)
    const pending = describeUpdateOutcome('x.com', { status: 'pending', change: REMOVAL }, undefined, NOW)

    expect(applied).toContain('Já vale')
    expect(pending).toContain('A regra atual vale até 30/12 às 13:30')
  })

  it('warns that an earlier request will replace the tightened rule', () => {
    expect(describeUpdateOutcome('x.com', { status: 'applied', rule: RULE }, REMOVAL, NOW)).toContain(
      'vai substituir esta mudança',
    )
  })
})

describe('describeScheduleForecast', () => {
  const longerEvening: RuleSchedule = { mode: 'schedule', windows: [{ ...EVENING, end: '21:00' }] }

  it('tells whether the change waits', () => {
    expect(describeScheduleForecast(RULE, { mode: 'always', windows: [] })).toContain('vale assim que')
    expect(describeScheduleForecast(RULE, longerEvening)).toContain('depois da espera')
    expect(describeScheduleForecast(longerEvening, RULE)).toContain('vale assim que')
  })

  it('stays quiet while the schedule is incomplete', () => {
    expect(describeScheduleForecast(RULE, { mode: 'schedule', windows: [] })).toBeNull()
  })
})
