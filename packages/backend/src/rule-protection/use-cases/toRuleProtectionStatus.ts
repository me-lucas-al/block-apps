import type { RuleProtectionRecord, RuleProtectionStatus } from '../contracts/RuleProtectionRecord'

export function toRuleProtectionStatus(record: RuleProtectionRecord | null): RuleProtectionStatus {
  if (!record) return { enabled: false, questions: [] }
  return {
    enabled: true,
    questions: record.questions.map((item) => item.question),
  }
}
