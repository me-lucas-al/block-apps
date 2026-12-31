export type SecurityQuestionInput = {
  readonly question: string
  readonly answer: string
}

export type StoredSecurityQuestion = {
  readonly question: string
  readonly answerSalt: string
  readonly answerHash: string
}

export type RuleProtectionRecord = {
  readonly passwordSalt: string
  readonly passwordHash: string
  readonly questions: readonly StoredSecurityQuestion[]
  readonly updatedAt: string
}

export type RuleProtectionStatus = {
  readonly enabled: boolean
  readonly questions: readonly string[]
}
