export class InvalidRuleProtectionPasswordError extends Error {
  readonly code = 'rule-protection-password-invalid'

  constructor() {
    super('Senha de proteção incorreta.')
    this.name = 'InvalidRuleProtectionPasswordError'
  }
}
