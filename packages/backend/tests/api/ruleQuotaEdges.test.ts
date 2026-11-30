import { describe, expect, it } from 'vitest'
import { buildKeywordBody, postKeywordsInParallel } from '../helpers/quotaFixtures'
import { listRules, postRule, requestRemoval, SITE_RULE_BODY } from '../helpers/ruleFixtures'
import { backendFactories } from '../helpers/testBackends'
import { useTestBackend } from '../helpers/useTestBackend'

describe.each(backendFactories)('rule quota with a limit of zero ($name)', (factory) => {
  const backend = useTestBackend(factory, 0)

  it('refuses every creation and stores nothing', async () => {
    const reply = await postRule(backend(), buildKeywordBody(1))
    expect(reply.status).toBe(422)
    expect((await listRules(backend())).json).toEqual([])
  })
})

describe.each(backendFactories)('rule quota with a limit of one ($name)', (factory) => {
  const backend = useTestBackend(factory, 1)

  it('accepts a single rule and refuses the next one', async () => {
    const firstReply = await postRule(backend(), buildKeywordBody(1))
    const secondReply = await postRule(backend(), buildKeywordBody(2))
    expect([firstReply.status, secondReply.status]).toEqual([201, 422])
  })
})

describe.each(backendFactories)('rule quota with a limit of two ($name)', (factory) => {
  const backend = useTestBackend(factory, 2)

  it('does not charge a slot for a duplicate rule', async () => {
    await postRule(backend(), buildKeywordBody(1))
    const duplicateReply = await postRule(backend(), buildKeywordBody(1))
    const secondReply = await postRule(backend(), buildKeywordBody(2))
    expect([duplicateReply.status, secondReply.status]).toEqual([409, 201])
    expect((await listRules(backend())).json).toHaveLength(2)
  })

  it('keeps the count right after a duplicate attempt and an applied removal', async () => {
    await backend().setCooldownHours('user-1', 24)
    await postRule(backend(), SITE_RULE_BODY)
    await postRule(backend(), SITE_RULE_BODY)
    await requestRemoval(backend())
    backend().clock.advanceHours(25)
    await backend().applyAllDueChanges()
    const statuses = await postKeywordsInParallel(backend(), 3)
    expect(statuses.filter((status) => status === 201)).toHaveLength(2)
  })
})
