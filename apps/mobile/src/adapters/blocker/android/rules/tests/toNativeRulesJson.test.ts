import type { BlockRule } from '@block-apps/core'
import { describe, expect, it } from 'vitest'
import { toNativeRulesJson } from '../toNativeRulesJson'

const appRule: BlockRule = {
  id: 'rule-1',
  targetType: 'app',
  target: 'com.instagram.android',
  mode: 'schedule',
  windows: [{ days: [1, 2], start: '18:00', end: '20:00' }],
}

const siteRule: BlockRule = {
  id: 'rule-2',
  targetType: 'site',
  target: 'example.com',
  mode: 'always',
  windows: [],
}

const keywordRule: BlockRule = {
  id: 'rule-3',
  targetType: 'keyword',
  target: 'aposta',
  mode: 'always',
  windows: [],
}

describe('toNativeRulesJson', () => {
  it('sends keyword rules and browser protections', () => {
    const protectionRule: BlockRule = {
      ...keywordRule,
      id: 'rule-4',
      targetType: 'protection',
      target: 'adult-content',
    }
    expect(JSON.parse(toNativeRulesJson([keywordRule, protectionRule]))).toEqual([
      keywordRule,
      protectionRule,
    ])
  })

  it('never sends the iOS strict mode', () => {
    const strictMode: BlockRule = {
      ...keywordRule,
      targetType: 'protection',
      target: 'ios-deny-app-removal',
    }
    expect(toNativeRulesJson([strictMode])).toBe('[]')
  })

  it('sends app and site rules for enforcement on Android', () => {
    expect(JSON.parse(toNativeRulesJson([appRule, siteRule]))).toEqual([
      {
        id: 'rule-1',
        targetType: 'app',
        target: 'com.instagram.android',
        mode: 'schedule',
        windows: [{ days: [1, 2], start: '18:00', end: '20:00' }],
      },
      {
        id: 'rule-2',
        targetType: 'site',
        target: 'example.com',
        mode: 'always',
        windows: [],
      },
    ])
  })

  it('serializes no rules as an empty array', () => {
    expect(toNativeRulesJson([])).toBe('[]')
  })
})
