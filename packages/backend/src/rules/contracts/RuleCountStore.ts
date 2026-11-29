export interface RuleCountStore {
  readRuleCount(userId: string): Promise<number | null>
  initializeRuleCount(userId: string, ruleCount: number): Promise<void>
}
