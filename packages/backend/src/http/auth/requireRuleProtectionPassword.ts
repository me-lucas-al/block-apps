import type { MiddlewareHandler } from 'hono'
import type { VerifyRuleProtectionPasswordUseCase } from '../../rule-protection/use-cases/VerifyRuleProtectionPasswordUseCase'
import type { ApiEnv } from '../app/ApiEnv'

export const RULE_PROTECTION_PASSWORD_HEADER = 'x-rule-protection-password'

export function requireRuleProtectionPassword(
  verifier: VerifyRuleProtectionPasswordUseCase,
): MiddlewareHandler<ApiEnv> {
  return async (context, next) => {
    const password = context.req.header(RULE_PROTECTION_PASSWORD_HEADER)
    await verifier.verifyIfEnabled(context.var.user.userId, password)
    await next()
  }
}
