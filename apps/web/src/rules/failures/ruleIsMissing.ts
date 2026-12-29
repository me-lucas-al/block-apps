import { ApiError } from '@block-apps/api'

export function ruleIsMissing(failure: unknown): boolean {
  return failure instanceof ApiError && failure.status === 404
}
