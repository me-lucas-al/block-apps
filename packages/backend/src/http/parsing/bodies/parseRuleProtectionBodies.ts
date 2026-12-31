import { ValidationError } from '../../../domain/errors/ValidationError'
import type { SecurityQuestionInput } from '../../../rule-protection/contracts/RuleProtectionRecord'
import { readRecord } from '../fields/readRecord'
import { readTextField } from '../fields/readTextField'

function parseSecurityQuestion(entry: unknown, index: number): SecurityQuestionInput {
  const record = readRecord(entry, `securityQuestions[${index}]`)
  return {
    question: readTextField(record, 'question'),
    answer: readTextField(record, 'answer'),
  }
}

export function parseEnableRuleProtectionBody(body: unknown): {
  readonly password: string
  readonly securityQuestions: readonly SecurityQuestionInput[]
} {
  const record = readRecord(body, 'body')
  const password = readTextField(record, 'password')
  const rawQuestions = record['securityQuestions']
  if (!Array.isArray(rawQuestions)) {
    throw new ValidationError('securityQuestions must be an array')
  }
  return {
    password,
    securityQuestions: rawQuestions.map(parseSecurityQuestion),
  }
}

export function parsePasswordOnlyBody(body: unknown): { readonly password: string } {
  const record = readRecord(body, 'body')
  return { password: readTextField(record, 'password') }
}

export function parseChangeRuleProtectionPasswordBody(body: unknown): {
  readonly currentPassword: string
  readonly newPassword: string
} {
  const record = readRecord(body, 'body')
  return {
    currentPassword: readTextField(record, 'currentPassword'),
    newPassword: readTextField(record, 'newPassword'),
  }
}

export function parseRecoverRuleProtectionPasswordBody(body: unknown): {
  readonly answers: readonly string[]
  readonly newPassword: string
} {
  const record = readRecord(body, 'body')
  const rawAnswers = record['answers']
  if (!Array.isArray(rawAnswers) || !rawAnswers.every((entry) => typeof entry === 'string')) {
    throw new ValidationError('answers must be an array of strings')
  }
  return {
    answers: rawAnswers,
    newPassword: readTextField(record, 'newPassword'),
  }
}
