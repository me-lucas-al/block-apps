import { describe, expect, it } from 'vitest'
import { buildKeywordBody, postKeywordsInParallel } from '../helpers/quotaFixtures'
import { listRules, postRule } from '../helpers/ruleFixtures'
import { backendFactories } from '../helpers/testBackends'
import { useTestBackend } from '../helpers/useTestBackend'

const RULE_LIMIT = 3
const PARALLEL_ATTEMPTS = 10

describe.each(backendFactories)('rule quota under concurrency ($name)', (factory) => {
  const backend = useTestBackend(factory, RULE_LIMIT)

  it('stores exactly the limit when many creations race above it', async () => {
    const statuses = await postKeywordsInParallel(backend(), PARALLEL_ATTEMPTS)
    const createdCount = statuses.filter((status) => status === 201).length
    const rejectedCount = statuses.filter((status) => status === 422).length
    expect(createdCount).toBe(RULE_LIMIT)
    expect(rejectedCount).toBe(PARALLEL_ATTEMPTS - RULE_LIMIT)
    expect((await listRules(backend())).json).toHaveLength(RULE_LIMIT)
  })

  it('keeps the limit when a second wave races after the first filled it', async () => {
    await postKeywordsInParallel(backend(), PARALLEL_ATTEMPTS)
    const secondWave = await postKeywordsInParallel(backend(), PARALLEL_ATTEMPTS)
    expect(secondWave.filter((status) => status === 201)).toHaveLength(0)
    expect((await listRules(backend())).json).toHaveLength(RULE_LIMIT)
  })

  it('lets only one of many identical creations in and charges one slot', async () => {
    const replies = await Promise.all(
      Array.from({ length: 5 }, () => postRule(backend(), buildKeywordBody(0))),
    )
    expect(replies.filter((reply) => reply.status === 201)).toHaveLength(1)
    expect(replies.filter((reply) => reply.status === 409)).toHaveLength(4)
    const moreStatuses = await postKeywordsInParallel(backend(), 6)
    expect(moreStatuses.filter((status) => status === 201)).toHaveLength(RULE_LIMIT - 1)
  })
})
