export type SecurityQuestionInput = {
  readonly question: string
  readonly answer: string
}

export type RuleProtectionStatus = {
  readonly enabled: boolean
  readonly questions: readonly string[]
}

export interface RuleProtectionGateway {
  readStatus(): Promise<RuleProtectionStatus>
  enable(
    password: string,
    securityQuestions: readonly SecurityQuestionInput[],
  ): Promise<RuleProtectionStatus>
  disable(password: string): Promise<RuleProtectionStatus>
  changePassword(currentPassword: string, newPassword: string): Promise<RuleProtectionStatus>
  recoverPassword(answers: readonly string[], newPassword: string): Promise<RuleProtectionStatus>
  verifyPassword(password: string): Promise<void>
}
