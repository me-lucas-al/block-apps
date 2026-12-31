export class RuleProtectionPasswordRequiredError extends Error {
  readonly code = 'rule-protection-password-required'

  constructor() {
    super('Digite a senha de proteção das regras para continuar.')
    this.name = 'RuleProtectionPasswordRequiredError'
  }
}
