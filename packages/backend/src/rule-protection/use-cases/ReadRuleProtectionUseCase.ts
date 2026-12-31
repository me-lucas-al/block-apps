import type { RuleProtectionStatus } from '../contracts/RuleProtectionRecord'
import type { RuleProtectionStore } from '../contracts/RuleProtectionStore'
import { toRuleProtectionStatus } from './toRuleProtectionStatus'

export class ReadRuleProtectionUseCase {
  constructor(private readonly store: RuleProtectionStore) {}

  async readStatus(userId: string): Promise<RuleProtectionStatus> {
    const record = await this.store.read(userId)
    return toRuleProtectionStatus(record)
  }
}
