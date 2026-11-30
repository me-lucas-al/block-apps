import { describe, expect, it } from 'vitest'
import {
  buildKeywordBody,
  buildStoredKeywordRule,
  buildStoredSiteRule,
  postKeywordsInParallel,
} from '../helpers/quotaFixtures'
import { listRules, postRule, requestRemoval } from '../helpers/ruleFixtures'
import { backendFactories } from '../helpers/testBackends'
import { useTestBackend } from '../helpers/useTestBackend'

const RULE_LIMIT = 3

describe.each(backendFactories)('rule quota for users without a counter ($name)', (factory) => {
  const backend = useTestBackend(factory, RULE_LIMIT)

  it('counts the stored rules before the first creation', async () => {
    await backend().plantRulesWithoutCounter('user-1', [buildStoredKeywordRule(1), buildStoredKeywordRule(2)])
    const firstReply = await postRule(backend(), buildKeywordBody(3))
    const secondReply = await postRule(backend(), buildKeywordBody(4))
    expect([firstReply.status, secondReply.status]).toEqual([201, 422])
    expect((await listRules(backend())).json).toHaveLength(RULE_LIMIT)
  })

  it('refuses the creation of a user already at the limit', async () => {
    const storedRules = [1, 2, 3].map(buildStoredKeywordRule)
    await backend().plantRulesWithoutCounter('user-1', storedRules)
    const reply = await postRule(backend(), buildKeywordBody(4))
    expect(reply.status).toBe(422)
  })

  it('initializes the counter once when creations race for the first time', async () => {
    await backend().plantRulesWithoutCounter('user-1', [buildStoredKeywordRule(100)])
    const statuses = await postKeywordsInParallel(backend(), 8)
    expect(statuses.filter((status) => status === 201)).toHaveLength(RULE_LIMIT - 1)
    expect((await listRules(backend())).json).toHaveLength(RULE_LIMIT)
  })

  it('does not mix the rules of other users into the count', async () => {
    await backend().plantRulesWithoutCounter('user-2', [1, 2, 3].map(buildStoredKeywordRule))
    const reply = await postRule(backend(), buildKeywordBody(4))
    expect(reply.status).toBe(201)
  })

  it('frees a slot when the first thing a user does is an applied removal', async () => {
    await backend().setCooldownHours('user-1', 24)
    const siteRule = buildStoredSiteRule('example.com')
    await backend().plantRulesWithoutCounter('user-1', [siteRule, ...[1, 2].map(buildStoredKeywordRule)])
    await requestRemoval(backend())
    backend().clock.advanceHours(25)
    await backend().applyAllDueChanges()
    const statuses = await postKeywordsInParallel(backend(), 4)
    expect(statuses.filter((status) => status === 201)).toHaveLength(RULE_LIMIT - 2)
    expect((await listRules(backend())).json).toHaveLength(RULE_LIMIT)
  })
})
