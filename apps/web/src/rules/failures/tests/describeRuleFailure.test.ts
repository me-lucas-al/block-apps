import { ApiError } from '@block-apps/api'
import { describe, expect, it } from 'vitest'
import { RuleDraftError } from '../../drafts/RuleDraftError'
import { describeRuleFailure } from '../describeRuleFailure'
import { showsOutdatedRules } from '../showsOutdatedRules'

describe('describeRuleFailure', () => {
  it('shows the limit when the quota is used up', () => {
    const quotaFailure = new ApiError(422, 'rule limit of 5 reached', {
      code: 'rule-quota-exceeded',
      maxRulesPerUser: 5,
    })

    expect(describeRuleFailure(quotaFailure)).toBe(
      'Você atingiu o limite de 5 regras. Uma remoção só abre vaga quando passa a valer.',
    )
  })

  it.each([
    ['a repeated rule', new ApiError(409, 'rule already exists'), 'Já existe uma regra'],
    ['a rule changed elsewhere', new ApiError(409, 'rule schedule changed'), 'em outro lugar'],
    [
      'an account being deleted',
      new ApiError(409, 'account deletion in progress', { code: 'account-deletion-in-progress' }),
      'está em andamento',
    ],
    ['an expired session', new ApiError(401, 'Unauthorized'), 'Sua sessão expirou'],
    ['a missing rule', new ApiError(404, 'rule not found'), 'não existe mais'],
    ['a server failure', new ApiError(500, 'internal error'), 'não respondeu como esperado'],
    ['a network failure', new TypeError('Failed to fetch'), 'Sem conexão'],
    ['an invalid draft', new RuleDraftError('no-days'), 'Marque pelo menos um dia'],
    ['an unknown failure', 'boom', 'não respondeu como esperado'],
  ])('explains %s', (_situation, failure, expectedText) => {
    expect(describeRuleFailure(failure)).toContain(expectedText)
  })
})

describe('showsOutdatedRules', () => {
  it('asks for a reload only when the server disagrees with the list', () => {
    expect(showsOutdatedRules(new ApiError(409, 'conflict'))).toBe(true)
    expect(showsOutdatedRules(new ApiError(404, 'not found'))).toBe(true)
    expect(showsOutdatedRules(new ApiError(422, 'quota'))).toBe(false)
    expect(showsOutdatedRules(new TypeError('offline'))).toBe(false)
  })
})
