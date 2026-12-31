import { InvalidRuleProtectionPasswordError } from '../../domain/errors/InvalidRuleProtectionPasswordError'
import { RuleProtectionPasswordRequiredError } from '../../domain/errors/RuleProtectionPasswordRequiredError'
import type { RuleProtectionStore } from '../contracts/RuleProtectionStore'
import { verifySecret } from '../crypto/secretHash'

export class VerifyRuleProtectionPasswordUseCase {
  constructor(private readonly store: RuleProtectionStore) {}

  async verifyIfEnabled(userId: string, password: string | undefined): Promise<void> {
    const existing = await this.store.read(userId)
    if (!existing) return
    if (!password) throw new RuleProtectionPasswordRequiredError()
    if (!verifySecret(password, existing.passwordSalt, existing.passwordHash)) {
      throw new InvalidRuleProtectionPasswordError()
    }
  }
}
