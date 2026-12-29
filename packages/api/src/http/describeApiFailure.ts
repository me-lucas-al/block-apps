import { ApiError } from './client/ApiError'
import { CONNECTION_FAILURE_MESSAGE, isConnectionFailure } from './isConnectionFailure'

const RULE_QUOTA_EXCEEDED_CODE = 'rule-quota-exceeded'
const UNEXPECTED_FAILURE_MESSAGE = 'Erro inesperado'
export const SERVER_FAILURE_MESSAGE = 'O servidor não respondeu como esperado. Tente de novo em instantes.'
const EXPIRED_SESSION_MESSAGE = 'Sua sessão expirou. Entre novamente.'

function readRuleQuotaLimit(details: unknown): number | null | undefined {
  if (typeof details !== 'object' || details === null) return undefined
  if (!('code' in details) || details.code !== RULE_QUOTA_EXCEEDED_CODE) return undefined
  if (!('maxRulesPerUser' in details)) return null
  return typeof details.maxRulesPerUser === 'number' ? details.maxRulesPerUser : null
}

function describeRuleQuotaExceeded(limit: number | null): string {
  if (limit === null) return 'Você atingiu o limite de regras.'
  return `Você atingiu o limite de ${limit} regras.`
}

export function describeApiFailure(failure: unknown): string {
  if (failure instanceof ApiError) {
    const ruleQuotaLimit = readRuleQuotaLimit(failure.details)
    if (ruleQuotaLimit !== undefined) return describeRuleQuotaExceeded(ruleQuotaLimit)
    if (failure.status === 401) return EXPIRED_SESSION_MESSAGE
    if (failure.status >= 500) return SERVER_FAILURE_MESSAGE
  }
  if (isConnectionFailure(failure)) return CONNECTION_FAILURE_MESSAGE
  return failure instanceof Error ? failure.message : UNEXPECTED_FAILURE_MESSAGE
}
