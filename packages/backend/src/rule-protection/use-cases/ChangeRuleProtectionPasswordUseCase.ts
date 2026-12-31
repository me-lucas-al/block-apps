import { InvalidRuleProtectionPasswordError } from '../../domain/errors/InvalidRuleProtectionPasswordError'
import { NotFoundError } from '../../domain/errors/NotFoundError'
import type { Clock } from '../../domain/time/Clock'
import type { RuleProtectionStatus } from '../contracts/RuleProtectionRecord'
import type { RuleProtectionStore } from '../contracts/RuleProtectionStore'
import { hashSecret, verifySecret } from '../crypto/secretHash'
import { validateRuleProtectionPassword } from '../validation/validateRuleProtection'
import { toRuleProtectionStatus } from './toRuleProtectionStatus'

export class ChangeRuleProtectionPasswordUseCase {
  constructor(
    private readonly store: RuleProtectionStore,
    private readonly clock: Clock,
  ) {}

  async changePassword(
    userId: string,
    currentPassword: string,
    newPassword: string,
  ): Promise<RuleProtectionStatus> {
    const existing = await this.store.read(userId)
    if (!existing) throw new NotFoundError('A proteção por senha não está ativa.')
    if (!verifySecret(currentPassword, existing.passwordSalt, existing.passwordHash)) {
      throw new InvalidRuleProtectionPasswordError()
    }
    const hashedPassword = hashSecret(validateRuleProtectionPassword(newPassword))
    const updated = {
      ...existing,
      passwordSalt: hashedPassword.salt,
      passwordHash: hashedPassword.hash,
      updatedAt: this.clock().toISOString(),
    }
    await this.store.save(userId, updated)
    return toRuleProtectionStatus(updated)
  }
}
