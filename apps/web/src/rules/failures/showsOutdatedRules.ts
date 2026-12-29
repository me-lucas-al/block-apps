import { ApiError } from '@block-apps/api'

const OUTDATED_RULES_STATUSES: readonly number[] = [404, 409]

export function showsOutdatedRules(failure: unknown): boolean {
  return failure instanceof ApiError && OUTDATED_RULES_STATUSES.includes(failure.status)
}
