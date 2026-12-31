import type { BlockRule } from '@block-apps/core'
import { describe, expect, it } from 'vitest'
import { buildAccountSummary } from '../buildAccountSummary'

const WEDNESDAY_AT_LUNCH = new Date(2026, 11, 30, 12, 24)

function siteRule(target: string, mode: BlockRule['mode']): BlockRule {
  const windows = mode === 'schedule' ? [{ days: [3 as const], start: '12:00', end: '13:00' }] : []
  return { id: `site~${target}`, targetType: 'site', target, mode, windows }
}

function headlineFor(rules: readonly BlockRule[]): string {
  return buildAccountSummary(rules, WEDNESDAY_AT_LUNCH).headline
}

describe('buildAccountSummary', () => {
  it('invites to start without rules', () => {
    expect(headlineFor([])).toBe('Nada bloqueado ainda.')
  })

  it('does not deny the blocking of an account that only has protections', () => {
    const protection: BlockRule = {
      id: 'protection~adult-content',
      targetType: 'protection',
      target: 'adult-content',
      mode: 'always',
      windows: [],
    }

    expect(headlineFor([protection])).toBe('Seus bloqueios estão ligados.')
  })

  it('counts the rules that only the iPhone changes', () => {
    const iphoneRule: BlockRule = {
      id: 'iosSelection~redes',
      targetType: 'iosSelection',
      target: 'redes',
      mode: 'schedule',
      windows: [{ days: [3], start: '12:00', end: '13:00' }],
    }

    const summary = buildAccountSummary([siteRule('a.com', 'always'), iphoneRule], WEDNESDAY_AT_LUNCH)

    expect(summary.headline).toBe('Agora, redes está livre até 13h.')
    expect(summary.listedRules.map(({ iphoneOnly }) => iphoneOnly)).toEqual([true, false])
  })

  it('does not claim a blocking while no device is connected', () => {
    const summary = buildAccountSummary([siteRule('a.com', 'always')], WEDNESDAY_AT_LUNCH, true)

    expect(summary.headline).toBe('Falta instalar o Block Apps em um aparelho.')
  })

  it('says when everything is blocked', () => {
    expect(headlineFor([siteRule('a.com', 'always')])).toBe('Tudo bloqueado agora.')
  })

  it('names the only open rule and until when', () => {
    expect(headlineFor([siteRule('a.com', 'always'), siteRule('b.com', 'schedule')])).toBe(
      'Agora, b.com está livre até 13h.',
    )
  })

  it('counts several open rules and lists them first', () => {
    const rules = [siteRule('a.com', 'always'), siteRule('c.com', 'schedule'), siteRule('b.com', 'schedule')]

    const summary = buildAccountSummary(rules, WEDNESDAY_AT_LUNCH)

    expect(summary.headline).toBe('2 bloqueios livres agora.')
    expect(summary.listedRules.map(({ name }) => name)).toEqual(['b.com', 'c.com', 'a.com'])
  })
})
