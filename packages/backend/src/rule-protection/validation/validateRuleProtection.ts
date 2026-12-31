import { ValidationError } from '../../domain/errors/ValidationError'
import type { SecurityQuestionInput } from '../contracts/RuleProtectionRecord'

export const REQUIRED_SECURITY_QUESTION_COUNT = 3
const MIN_PASSWORD_LENGTH = 4
const MAX_PASSWORD_LENGTH = 128
const MIN_QUESTION_LENGTH = 3
const MAX_QUESTION_LENGTH = 160
const MAX_ANSWER_LENGTH = 160

export function validateRuleProtectionPassword(password: string): string {
  if (password.length < MIN_PASSWORD_LENGTH || password.length > MAX_PASSWORD_LENGTH) {
    throw new ValidationError(
      `A senha de proteção precisa ter entre ${MIN_PASSWORD_LENGTH} e ${MAX_PASSWORD_LENGTH} caracteres.`,
    )
  }
  return password
}

export function validateSecurityQuestions(
  inputs: readonly SecurityQuestionInput[],
): readonly SecurityQuestionInput[] {
  if (inputs.length !== REQUIRED_SECURITY_QUESTION_COUNT) {
    throw new ValidationError('Cadastre exatamente 3 perguntas de recuperação.')
  }
  const seenQuestions = new Set<string>()
  return inputs.map((item) => {
    const question = item.question.trim()
    const answer = item.answer.trim()
    if (question.length < MIN_QUESTION_LENGTH || question.length > MAX_QUESTION_LENGTH) {
      throw new ValidationError('Cada pergunta precisa ter entre 3 e 160 caracteres.')
    }
    if (answer.length < 1 || answer.length > MAX_ANSWER_LENGTH) {
      throw new ValidationError('Preencha a resposta de todas as 3 perguntas.')
    }
    const normalizedQuestion = question.toLowerCase()
    if (seenQuestions.has(normalizedQuestion)) {
      throw new ValidationError('As 3 perguntas de recuperação precisam ser diferentes.')
    }
    seenQuestions.add(normalizedQuestion)
    return { question, answer }
  })
}

export function validateRecoveryAnswers(answers: readonly string[]): readonly string[] {
  if (answers.length !== REQUIRED_SECURITY_QUESTION_COUNT) {
    throw new ValidationError('Responda todas as 3 perguntas de recuperação.')
  }
  return answers.map((answer) => {
    const trimmed = answer.trim()
    if (trimmed.length < 1 || trimmed.length > MAX_ANSWER_LENGTH) {
      throw new ValidationError('Responda todas as 3 perguntas de recuperação.')
    }
    return trimmed
  })
}
