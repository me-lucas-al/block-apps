import { act, cleanup, renderHook, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ALWAYS_BLOCKED_RULE } from '../../../../tests/helpers/ruleFixtures'
import { useRuleList } from '../useRuleList'

const services = vi.hoisted(() => {
  const reloads: { notifyChange: () => void } = { notifyChange: () => undefined }
  return {
    reloads,
    listedTargetTypes: ['app'],
    ruleRepository: {
      list: vi.fn(),
      subscribeToRuleChanges: (onChange: () => void) => {
        reloads.notifyChange = onChange
        return () => undefined
      },
    },
    pendingRuleChanges: {
      applyDueChanges: vi.fn(async () => undefined),
      listPendingChanges: vi.fn(async () => []),
    },
    rulesSync: { push: vi.fn(async () => undefined) },
    userSession: { currentUserId: async () => 'account-1' },
  }
})

vi.mock('../../../services/ServicesContext', () => ({ useServices: () => services }))

describe('useRuleList', () => {
  afterEach(() => {
    cleanup()
    services.ruleRepository.list.mockReset()
    services.rulesSync.push.mockReset()
  })

  it('reports a failed first load without pretending the rules were loaded', async () => {
    services.ruleRepository.list.mockRejectedValueOnce(new Error('offline'))
    const { result: ruleList } = renderHook(() => useRuleList())
    await waitFor(() => expect(ruleList.current.reloadError).not.toBeNull())
    expect(ruleList.current.hasLoadedRules).toBe(false)

    services.ruleRepository.list.mockResolvedValueOnce([ALWAYS_BLOCKED_RULE])
    await act(() => ruleList.current.retryLoadingRules())

    expect(ruleList.current).toMatchObject({ hasLoadedRules: true, reloadError: null, retrying: false })
    expect(ruleList.current.rules).toEqual([ALWAYS_BLOCKED_RULE])
  })

  it('keeps the loaded rules when a later reload fails', async () => {
    services.ruleRepository.list.mockResolvedValueOnce([ALWAYS_BLOCKED_RULE])
    const { result: ruleList } = renderHook(() => useRuleList())
    await waitFor(() => expect(ruleList.current.hasLoadedRules).toBe(true))

    services.ruleRepository.list.mockRejectedValueOnce(new Error('offline'))
    await act(async () => services.reloads.notifyChange())

    expect(ruleList.current.reloadError).not.toBeNull()
    expect(ruleList.current.rules).toEqual([ALWAYS_BLOCKED_RULE])
  })

  it('shows the loaded rules even when the device cannot apply them', async () => {
    services.ruleRepository.list.mockResolvedValueOnce([ALWAYS_BLOCKED_RULE])
    services.rulesSync.push.mockRejectedValueOnce(new Error('native failure'))
    const { result: ruleList } = renderHook(() => useRuleList())

    await waitFor(() => expect(ruleList.current.reloadError).not.toBeNull())
    expect(ruleList.current.rules).toEqual([ALWAYS_BLOCKED_RULE])
  })
})
