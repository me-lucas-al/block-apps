import { type BlockRule, buildRuleId, type PendingRuleChange, type TargetType } from '@block-apps/core'
import { describe, expect, it } from 'vitest'
import { filterRulesByText } from '../filterRulesByText'
import { groupRulesForList } from '../groupRulesForList'
import { hasDueChange } from '../hasDueChange'
import { LoadRulesOverviewUseCase } from '../LoadRulesOverviewUseCase'
import { readProtectionOverview } from '../readProtectionOverview'

function buildRule(targetType: TargetType, target: string): BlockRule {
  return { id: buildRuleId(targetType, target), targetType, target, mode: 'always', windows: [] }
}

const ADULT_PROTECTION = buildRule('protection', 'adult-content')
const RULES = [
  buildRule('keyword', 'poker'),
  buildRule('app', 'com.zhiliaoapp.musically'),
  buildRule('app', 'com.instagram.android'),
  buildRule('protection', 'ios-deny-app-removal'),
  buildRule('iosSelection', 'redes'),
  ADULT_PROTECTION,
]
const REMOVAL: PendingRuleChange = {
  id: ADULT_PROTECTION.id,
  ruleId: ADULT_PROTECTION.id,
  kind: 'delete',
  mode: null,
  windows: null,
  effectiveAt: '2026-12-30T12:00:00.000Z',
}

describe('LoadRulesOverviewUseCase', () => {
  it('applies the due changes before reading the rules', async () => {
    const calls: string[] = []
    const loadRulesOverview = new LoadRulesOverviewUseCase(
      { list: async () => (calls.push('list'), RULES) },
      {
        applyDueChanges: async () => void calls.push('apply'),
        listPendingChanges: async () => (calls.push('pending'), [REMOVAL]),
      },
    )

    expect(await loadRulesOverview.loadRulesOverview()).toMatchObject({
      rules: RULES,
      pendingChanges: [REMOVAL],
    })
    expect(calls[0]).toBe('apply')
  })

  it('still lists the rules when the due changes cannot be applied', async () => {
    const applyDueChanges = async () => Promise.reject(new Error('busy'))
    const loadRulesOverview = new LoadRulesOverviewUseCase(
      { list: async () => RULES },
      { applyDueChanges, listPendingChanges: async () => [] },
    )

    expect((await loadRulesOverview.loadRulesOverview()).rules).toEqual(RULES)
  })
})

describe('groupRulesForList', () => {
  it('groups by kind, sorts by name and leaves the browser protections out', () => {
    const groups = groupRulesForList(RULES)

    expect(groups.map(({ title, readOnly }) => [title, readOnly])).toEqual([
      ['Apps', false],
      ['Palavras de busca', false],
      ['Só no iPhone', true],
    ])
    expect(groups[0]?.rules.map(({ target }) => target)).toEqual([
      'com.instagram.android',
      'com.zhiliaoapp.musically',
    ])
    expect(groups.flatMap(({ rules }) => rules)).not.toContain(ADULT_PROTECTION)
  })
})

describe('filterRulesByText', () => {
  it.each(['tiktok', 'MUSICALLY', ' TikTok '])('finds the app by %s', (searchText) => {
    expect(filterRulesByText(RULES, searchText).map(({ target }) => target)).toEqual([
      'com.zhiliaoapp.musically',
    ])
  })

  it('keeps every rule without a search', () => {
    expect(filterRulesByText(RULES, '  ')).toEqual(RULES)
  })
})

describe('pending changes', () => {
  it('notices a change whose wait is over', () => {
    expect(hasDueChange([REMOVAL], new Date('2026-12-30T11:59:00Z'))).toBe(false)
    expect(hasDueChange([REMOVAL], new Date('2026-12-30T12:00:00Z'))).toBe(true)
  })

  it('reads the protection and its removal', () => {
    const overview = { rules: RULES, pendingChanges: [REMOVAL] }

    expect(readProtectionOverview('adult-content', overview)).toEqual({
      rule: ADULT_PROTECTION,
      removal: REMOVAL,
    })
    expect(readProtectionOverview('private-browsing', overview).rule).toBeUndefined()
  })
})
