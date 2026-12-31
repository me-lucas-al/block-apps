import type { RuleProtectionRecord } from './RuleProtectionRecord'

export interface RuleProtectionStore {
  read(userId: string): Promise<RuleProtectionRecord | null>
  save(userId: string, record: RuleProtectionRecord): Promise<void>
  remove(userId: string): Promise<void>
}
