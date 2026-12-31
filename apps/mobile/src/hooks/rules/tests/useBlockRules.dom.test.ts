import { act, cleanup, renderHook, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ALWAYS_BLOCKED_RULE } from '../../../../tests/helpers/ruleFixtures'
import { useBlockRules } from '../useBlockRules'

const services = vi.hoisted(() => {
  const polling: { notifyChange: () => void } = { notifyChange: () => undefined }
  return {
    polling,
    listedTargetTypes: ['app'],
    groupSelection: null,
    ruleRepository: {
      list: vi.fn(),
      subscribeToRuleChanges: (onChange: () => void) => {
        polling.notifyChange = onChange
        return () => undefined
      },
    },
    pendingRuleChanges: {
      applyDueChanges: async () => undefined,
      listPendingChanges: async () => [],
      requestRemoval: vi.fn(),
    },
    rulesSync: { push: async () => undefined },
    userSession: { currentUserId: async () => 'account-1' },
    ruleProtection: { runProtected: <T,>(action: () => Promise<T>) => action() },
  }
})

vi.mock('../../../services/ServicesContext', () => ({ useServices: () => services }))

async function renderLoadedRules() {
  services.ruleRepository.list.mockResolvedValue([ALWAYS_BLOCKED_RULE])
  const { result: blockRules } = renderHook(() => useBlockRules())
  await waitFor(() => expect(blockRules.current.hasLoadedRules).toBe(true))
  return blockRules
}

describe('useBlockRules', () => {
  afterEach(cleanup)

  it('keeps the failure of a removal on screen after a background reload', async () => {
    const blockRules = await renderLoadedRules()
    services.pendingRuleChanges.requestRemoval.mockRejectedValueOnce(new TypeError('Failed to fetch'))

    await act(() => blockRules.current.requestRemoval(ALWAYS_BLOCKED_RULE.id))
    await act(async () => services.polling.notifyChange())

    expect(blockRules.current.error).not.toBeNull()
    expect(blockRules.current.reloadFailed).toBe(false)
  })

  it('offers a reload when the change was saved but the list did not come back', async () => {
    const blockRules = await renderLoadedRules()
    services.pendingRuleChanges.requestRemoval.mockResolvedValueOnce(undefined)
    services.ruleRepository.list.mockRejectedValueOnce(new TypeError('Failed to fetch'))

    await act(() => blockRules.current.requestRemoval(ALWAYS_BLOCKED_RULE.id))
    expect(blockRules.current.reloadFailed).toBe(true)

    await act(() => blockRules.current.retryLoadingRules())
    expect(blockRules.current).toMatchObject({ error: null, reloadFailed: false })
  })
})
