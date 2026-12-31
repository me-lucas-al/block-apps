const RULE_PROTECTION_PASSWORD_HEADER = 'x-rule-protection-password'

export class RuleProtectionPasswordCarrier {
  private currentPassword: string | null = null

  readHeaders(): Record<string, string> {
    if (!this.currentPassword) return {}
    return { [RULE_PROTECTION_PASSWORD_HEADER]: this.currentPassword }
  }

  async withPassword<T>(password: string, run: () => Promise<T>): Promise<T> {
    this.currentPassword = password
    try {
      return await run()
    } finally {
      this.currentPassword = null
    }
  }
}
