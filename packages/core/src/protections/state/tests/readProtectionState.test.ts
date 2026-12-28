import { describe, expect, it } from 'vitest'
import type { BlockRule } from '../../../rules/blockRule'
import type { PendingRuleChange } from '../../../rules/pendingRuleChange'
import { ADULT_CONTENT_TARGET, PRIVATE_BROWSING_TARGET } from '../../browserProtections'
import { buildProtectionRule } from '../buildProtectionRule'
import { isProtectionOn } from '../isProtectionOn'
import { readProtectionState } from '../readProtectionState'

const adultRule: BlockRule = { id: 'adult-rule', ...buildProtectionRule(ADULT_CONTENT_TARGET) }
const removal: PendingRuleChange = {
  id: 'adult-rule',
  ruleId: 'adult-rule',
  kind: 'delete',
  mode: null,
  windows: null,
  effectiveAt: '2026-12-30T12:00:00.000Z',
}

describe('readProtectionState', () => {
  it('is off without a rule for the target', () => {
    expect(readProtectionState(PRIVATE_BROWSING_TARGET, [adultRule], [])).toEqual({ status: 'off' })
  })

  it('is on while the rule exists', () => {
    expect(readProtectionState(ADULT_CONTENT_TARGET, [adultRule], [])).toEqual({
      status: 'on',
      ruleId: 'adult-rule',
    })
  })

  it('shows the pending removal but stays in force', () => {
    expect(readProtectionState(ADULT_CONTENT_TARGET, [adultRule], [removal])).toEqual({
      status: 'turningOff',
      ruleId: 'adult-rule',
      removal,
    })
    expect(isProtectionOn(ADULT_CONTENT_TARGET, [adultRule])).toBe(true)
  })

  it('ignores other rule types with the same target', () => {
    const keywordRule: BlockRule = { ...adultRule, targetType: 'keyword' }
    expect(isProtectionOn(ADULT_CONTENT_TARGET, [keywordRule])).toBe(false)
  })
})
