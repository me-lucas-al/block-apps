import { InvalidRuleProtectionPasswordError } from '../../domain/errors/InvalidRuleProtectionPasswordError'
import type { RuleProtectionStatus } from '../contracts/RuleProtectionRecord'
import type { RuleProtectionStore } from '../contracts/RuleProtectionStore'
import { verifySecret } from '../crypto/secretHash'
import { toRuleProtectionStatus } from './toRuleProtectionStatus'

export class DisableRuleProtectionUseCase {
  constructor(private readonly store: RuleProtectionStore) {}

  async disable(userId: string, password: string): Promise<RuleProtectionStatus> {
    const existing = await this.store.read(userId)
    if (!existing) return toRuleProtectionStatus(null)
    if (!verifySecret(password, existing.passwordSalt, existing.passwordHash)) {
      throw new InvalidRuleProtectionPasswordError()
    }
    await this.store.remove(userId)
    return toRuleProtectionStatus(null)
  }
}
