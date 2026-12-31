import { describe, expect, it, vi } from 'vitest'
import { ApiError } from '../../src/http/client/ApiError'
import type { RuleProtectionGateway } from '../../src/repositories/contracts/RuleProtectionGateway'
import { RuleProtectionCancelledError } from '../../src/rule-protection/RuleProtectionCancelledError'
import { RuleProtectionCoordinator } from '../../src/rule-protection/RuleProtectionCoordinator'
import { RuleProtectionPasswordCarrier } from '../../src/rule-protection/RuleProtectionPasswordCarrier'

const ENABLED_STATUS = { enabled: true, questions: ['Q1?', 'Q2?', 'Q3?'] }

function buildGateway(enabled: boolean): RuleProtectionGateway {
  return {
    readStatus: vi.fn(async () => (enabled ? ENABLED_STATUS : { enabled: false, questions: [] })),
    enable: vi.fn(async () => ENABLED_STATUS),
    disable: vi.fn(async () => ({ enabled: false, questions: [] })),
    changePassword: vi.fn(async () => ENABLED_STATUS),
    recoverPassword: vi.fn(async () => ENABLED_STATUS),
    verifyPassword: vi.fn(async () => undefined),
  }
}

describe('RuleProtectionCoordinator', () => {
  it('runs directly when protection is disabled', async () => {
    const coordinator = new RuleProtectionCoordinator(
      buildGateway(false),
      new RuleProtectionPasswordCarrier(),
    )
    const outcome = await coordinator.runProtected(async () => 'ok')
    expect(outcome).toBe('ok')
  })

  it('prompts, retries on wrong password, and completes on valid password', async () => {
    const carrier = new RuleProtectionPasswordCarrier()
    const coordinator = new RuleProtectionCoordinator(buildGateway(true), carrier)
    const answers = ['errada', 'certa']
    coordinator.subscribePrompt((prompt) => {
      if (!prompt) return
      const next = answers.shift()
      if (next) prompt.submitPassword(next)
    })

    const outcome = await coordinator.runProtected(async () => {
      const header = carrier.readHeaders()['x-rule-protection-password']
      if (header !== 'certa') {
        throw new ApiError(403, 'invalid', { code: 'rule-protection-password-invalid' })
      }
      return 'done'
    })

    expect(outcome).toBe('done')
  })

  it('rejects with RuleProtectionCancelledError when prompt is cancelled', async () => {
    const coordinator = new RuleProtectionCoordinator(
      buildGateway(true),
      new RuleProtectionPasswordCarrier(),
    )
    coordinator.subscribePrompt((prompt) => {
      prompt?.cancel()
    })

    await expect(coordinator.runProtected(async () => 'nope')).rejects.toThrow(
      RuleProtectionCancelledError,
    )
  })
})
