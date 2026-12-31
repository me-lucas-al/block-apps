import { ApiError } from '../http/client/ApiError'

export const RULE_PROTECTION_PASSWORD_REQUIRED_CODE = 'rule-protection-password-required'
export const RULE_PROTECTION_PASSWORD_INVALID_CODE = 'rule-protection-password-invalid'
export const RULE_PROTECTION_RECOVERY_INVALID_CODE = 'rule-protection-recovery-invalid'

function readApiErrorCode(failure: unknown): string | null {
  if (!(failure instanceof ApiError)) return null
  if (typeof failure.details !== 'object' || failure.details === null) return null
  if (!('code' in failure.details)) return null
  return typeof failure.details.code === 'string' ? failure.details.code : null
}

export function isRuleProtectionPasswordRequired(failure: unknown): boolean {
  return readApiErrorCode(failure) === RULE_PROTECTION_PASSWORD_REQUIRED_CODE
}

export function isRuleProtectionPasswordInvalid(failure: unknown): boolean {
  return readApiErrorCode(failure) === RULE_PROTECTION_PASSWORD_INVALID_CODE
}

export function isRuleProtectionRecoveryInvalid(failure: unknown): boolean {
  return readApiErrorCode(failure) === RULE_PROTECTION_RECOVERY_INVALID_CODE
}
