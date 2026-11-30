import { describe, expect, it } from 'vitest'
import { ConflictError } from '../../src/domain/errors/ConflictError'
import { RuleQuotaExceededError } from '../../src/domain/errors/RuleQuotaExceededError'
import { insertRuleWithinQuota } from '../../src/storage/dynamodb/rules/count/insertRuleWithinQuota'
import { buildStoredSiteRule } from '../helpers/quotaFixtures'
import { buildCancelingContext, buildCancellation } from '../helpers/storage/buildCancelingContext'

const RULE = buildStoredSiteRule('example.com')

async function insertAfter(outcome: Error | null): Promise<unknown> {
  const { context } = buildCancelingContext([outcome])
  return insertRuleWithinQuota(context, 'user-1', RULE, 5).catch((error: unknown) => error)
}

describe('insertRuleWithinQuota failures', () => {
  it('reports the quota when only the counter condition fails', async () => {
    const error = await insertAfter(buildCancellation('None', 'ConditionalCheckFailed'))
    expect(error).toBeInstanceOf(RuleQuotaExceededError)
  })

  it('reports the quota when both conditions fail', async () => {
    const error = await insertAfter(buildCancellation('ConditionalCheckFailed', 'ConditionalCheckFailed'))
    expect(error).toBeInstanceOf(RuleQuotaExceededError)
  })

  it('reports a conflict when only the rule already exists', async () => {
    const error = await insertAfter(buildCancellation('ConditionalCheckFailed', 'None'))
    expect(error).toBeInstanceOf(ConflictError)
  })

  it('does not hide an unrelated cancellation reason', async () => {
    const cancellation = buildCancellation('None', 'ValidationError')
    expect(await insertAfter(cancellation)).toBe(cancellation)
  })

  it('stores the rule when the transaction goes through', async () => {
    expect(await insertAfter(null)).toBeUndefined()
  })
})
