import type { PendingRuleChange } from '@block-apps/core'
import { describe, expect, it, vi } from 'vitest'
import { RuleCountInitializingDueChangeApplier } from '../../src/cooldown/applying/RuleCountInitializingDueChangeApplier'
import type { DueChangeApplier } from '../../src/cooldown/contracts/DueChangeApplier'
import type { InitializeRuleCountUseCase } from '../../src/rules/quota/InitializeRuleCountUseCase'

function buildChange(kind: PendingRuleChange['kind']): PendingRuleChange {
  return {
    id: 'site~example.com',
    ruleId: 'site~example.com',
    kind,
    mode: 'always',
    windows: [],
    effectiveAt: '2026-01-02T00:00:00.000Z',
  }
}

function buildApplier() {
  const applyDueChange = vi.fn(async () => true)
  const initializeRuleCountIfMissing = vi.fn(async () => {})
  const wrapped: DueChangeApplier = { applyDueChange }
  const initializer = { initializeRuleCountIfMissing } as unknown as InitializeRuleCountUseCase
  const applier = new RuleCountInitializingDueChangeApplier(wrapped, initializer)
  return { applier, applyDueChange, initializeRuleCountIfMissing }
}

describe('RuleCountInitializingDueChangeApplier', () => {
  it('initializes the counter before applying a removal', async () => {
    const { applier, applyDueChange, initializeRuleCountIfMissing } = buildApplier()
    expect(await applier.applyDueChange('user-1', buildChange('delete'))).toBe(true)
    expect(initializeRuleCountIfMissing).toHaveBeenCalledWith('user-1')
    expect(initializeRuleCountIfMissing.mock.invocationCallOrder[0]).toBeLessThan(
      applyDueChange.mock.invocationCallOrder[0] ?? 0,
    )
  })

  it.each(['update', 'selectionRemoval'] as const)('leaves the counter alone for %s', async (kind) => {
    const { applier, applyDueChange, initializeRuleCountIfMissing } = buildApplier()
    await applier.applyDueChange('user-1', buildChange(kind))
    expect(initializeRuleCountIfMissing).not.toHaveBeenCalled()
    expect(applyDueChange).toHaveBeenCalledOnce()
  })
})
