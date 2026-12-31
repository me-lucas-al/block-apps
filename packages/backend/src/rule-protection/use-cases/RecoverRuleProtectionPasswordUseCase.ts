import { InvalidRecoveryAnswersError } from '../../domain/errors/InvalidRecoveryAnswersError'
import { NotFoundError } from '../../domain/errors/NotFoundError'
import type { Clock } from '../../domain/time/Clock'
import type { RuleProtectionStatus } from '../contracts/RuleProtectionRecord'
import type { RuleProtectionStore } from '../contracts/RuleProtectionStore'
import { hashSecret, normalizeRecoveryAnswer, verifySecret } from '../crypto/secretHash'
import {
  validateRecoveryAnswers,
  validateRuleProtectionPassword,
} from '../validation/validateRuleProtection'
import { toRuleProtectionStatus } from './toRuleProtectionStatus'

export class RecoverRuleProtectionPasswordUseCase {
  constructor(
    private readonly store: RuleProtectionStore,
    private readonly clock: Clock,
  ) {}

  async recoverPassword(
    userId: string,
    answers: readonly string[],
    newPassword: string,
  ): Promise<RuleProtectionStatus> {
    const existing = await this.store.read(userId)
    if (!existing) throw new NotFoundError('A proteção por senha não está ativa.')

    const validAnswers = validateRecoveryAnswers(answers)
    const validNewPassword = validateRuleProtectionPassword(newPassword)
    const matches = existing.questions.map((question, index) =>
      verifySecret(
        normalizeRecoveryAnswer(validAnswers[index] ?? ''),
        question.answerSalt,
        question.answerHash,
      ),
    )
    if (matches.length !== existing.questions.length || matches.some((matched) => !matched)) {
      throw new InvalidRecoveryAnswersError()
    }

    const hashedPassword = hashSecret(validNewPassword)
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
