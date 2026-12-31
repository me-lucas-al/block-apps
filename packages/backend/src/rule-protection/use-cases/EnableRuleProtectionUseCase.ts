import { ConflictError } from '../../domain/errors/ConflictError'
import type { Clock } from '../../domain/time/Clock'
import type {
  RuleProtectionRecord,
  RuleProtectionStatus,
  SecurityQuestionInput,
} from '../contracts/RuleProtectionRecord'
import type { RuleProtectionStore } from '../contracts/RuleProtectionStore'
import { hashSecret, normalizeRecoveryAnswer } from '../crypto/secretHash'
import {
  validateRuleProtectionPassword,
  validateSecurityQuestions,
} from '../validation/validateRuleProtection'
import { toRuleProtectionStatus } from './toRuleProtectionStatus'

export class EnableRuleProtectionUseCase {
  constructor(
    private readonly store: RuleProtectionStore,
    private readonly clock: Clock,
  ) {}

  async enable(
    userId: string,
    password: string,
    securityQuestions: readonly SecurityQuestionInput[],
  ): Promise<RuleProtectionStatus> {
    const existing = await this.store.read(userId)
    if (existing) throw new ConflictError('A proteção por senha já está ativa.')

    const validPassword = validateRuleProtectionPassword(password)
    const validQuestions = validateSecurityQuestions(securityQuestions)
    const hashedPassword = hashSecret(validPassword)
    const record: RuleProtectionRecord = {
      passwordSalt: hashedPassword.salt,
      passwordHash: hashedPassword.hash,
      questions: validQuestions.map(({ question, answer }) => {
        const hashedAnswer = hashSecret(normalizeRecoveryAnswer(answer))
        return { question, answerSalt: hashedAnswer.salt, answerHash: hashedAnswer.hash }
      }),
      updatedAt: this.clock().toISOString(),
    }
    await this.store.save(userId, record)
    return toRuleProtectionStatus(record)
  }
}
