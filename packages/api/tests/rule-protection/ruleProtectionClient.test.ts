import { describe, expect, it, vi } from 'vitest'
import { ApiError } from '../../src/http/client/ApiError'
import { HttpApiClient } from '../../src/http/client/HttpApiClient'
import { HttpRuleProtectionGateway } from '../../src/repositories/http/rule-protection/HttpRuleProtectionGateway'
import { RuleProtectionPasswordCarrier } from '../../src/rule-protection/RuleProtectionPasswordCarrier'
import {
  isRuleProtectionPasswordInvalid,
  isRuleProtectionPasswordRequired,
  isRuleProtectionRecoveryInvalid,
} from '../../src/rule-protection/ruleProtectionErrors'

describe('RuleProtectionPasswordCarrier & HttpRuleProtectionGateway', () => {
  it('attaches password header only during withPassword execution', async () => {
    const carrier = new RuleProtectionPasswordCarrier()
    const seenHeaders: Array<Record<string, string>> = []
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async (_url, init) => {
      seenHeaders.push((init?.headers as Record<string, string>) ?? {})
      return new Response(JSON.stringify({ enabled: false, questions: [] }), { status: 200 })
    })
    try {
      const client = new HttpApiClient({
        baseUrl: 'https://api.test',
        getToken: async () => 'jwt',
        getExtraHeaders: () => carrier.readHeaders(),
      })
      const gateway = new HttpRuleProtectionGateway(client)
      await gateway.readStatus()
      await carrier.withPassword('minha-senha', () => gateway.verifyPassword('minha-senha'))
      await gateway.readStatus()

      expect(seenHeaders[0]?.['x-rule-protection-password']).toBeUndefined()
      expect(seenHeaders[1]?.['x-rule-protection-password']).toBe('minha-senha')
      expect(seenHeaders[2]?.['x-rule-protection-password']).toBeUndefined()
    } finally {
      fetchSpy.mockRestore()
    }
  })

  it('identifies rule protection API error codes', () => {
    expect(
      isRuleProtectionPasswordRequired(
        new ApiError(403, 'required', { code: 'rule-protection-password-required' }),
      ),
    ).toBe(true)
    expect(
      isRuleProtectionPasswordInvalid(
        new ApiError(403, 'invalid', { code: 'rule-protection-password-invalid' }),
      ),
    ).toBe(true)
    expect(
      isRuleProtectionRecoveryInvalid(
        new ApiError(403, 'recovery', { code: 'rule-protection-recovery-invalid' }),
      ),
    ).toBe(true)
  })
})
