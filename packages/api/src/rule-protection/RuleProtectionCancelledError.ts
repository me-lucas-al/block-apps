export class RuleProtectionCancelledError extends Error {
  constructor() {
    super('Ação cancelada.')
    this.name = 'RuleProtectionCancelledError'
  }
}

export function isRuleProtectionCancelled(failure: unknown): boolean {
  return failure instanceof RuleProtectionCancelledError
}
