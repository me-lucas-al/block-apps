import { describe, expect, it } from 'vitest'
import { expandEnabledGroupsToRules } from '../expandEnabledGroupsToRules'
import { validateBlockGroup } from '../validateBlockGroup'

describe('validateBlockGroup', () => {
  it('normalizes and deduplicates apps, sites and keywords', () => {
    const result = validateBlockGroup('  Redes sociais  ', [
      { targetType: 'app', target: ' com.instagram.android ' },
      { targetType: 'app', target: 'com.instagram.android' },
      { targetType: 'site', target: 'https://www.Instagram.com/feed' },
      { targetType: 'keyword', target: '  Reels  ' },
    ])

    expect(result).toEqual({
      ok: true,
      name: 'Redes sociais',
      items: [
        { targetType: 'app', target: 'com.instagram.android' },
        { targetType: 'site', target: 'instagram.com' },
        { targetType: 'keyword', target: 'reels' },
      ],
    })
  })

  it('rejects blank names and invalid items', () => {
    expect(validateBlockGroup('   ', [])).toEqual({ ok: false, reason: 'invalid_name' })
    expect(validateBlockGroup('Foco', [{ targetType: 'site', target: 'not a host' }])).toEqual({
      ok: false,
      reason: 'invalid_item',
    })
  })
})

describe('expandEnabledGroupsToRules', () => {
  it('turns only enabled groups into always-blocked rules', () => {
    const rules = expandEnabledGroupsToRules([
      {
        id: 'g1',
        name: 'Social',
        enabled: true,
        items: [
          { targetType: 'app', target: 'com.instagram.android' },
          { targetType: 'site', target: 'instagram.com' },
        ],
        updatedAt: '2026-12-31T00:00:00.000Z',
      },
      {
        id: 'g2',
        name: 'Jogos',
        enabled: false,
        items: [{ targetType: 'app', target: 'com.example.game' }],
        updatedAt: '2026-12-31T00:00:00.000Z',
      },
    ])

    expect(rules).toHaveLength(2)
    expect(rules[0]).toMatchObject({ targetType: 'app', target: 'com.instagram.android', mode: 'always' })
    expect(rules[1]).toMatchObject({ targetType: 'site', target: 'instagram.com', mode: 'always' })
  })
})
