import type { DisclosedProtectionCheck, ProtectionCheck } from '../ports/protection/ProtectionPort'

export function isDisclosedCheck(check: ProtectionCheck): check is DisclosedProtectionCheck {
  return check.disclosure !== undefined
}
