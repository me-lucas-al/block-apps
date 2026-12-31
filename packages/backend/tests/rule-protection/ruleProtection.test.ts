import { describe, expect, it } from 'vitest'
import { callApi } from '../helpers/callApi'
import { SITE_RULE_BODY, SITE_RULE_ID } from '../helpers/ruleFixtures'
import { backendFactories } from '../helpers/testBackends'
import { useTestBackend } from '../helpers/useTestBackend'

const QUESTIONS = [
  { question: 'Nome do primeiro pet?', answer: 'Rex' },
  { question: 'Cidade onde nasceu?', answer: 'São Paulo' },
  { question: 'Comida favorita?', answer: 'Pizza' },
]

describe.each(backendFactories)('Rule password protection ($name)', (factory) => {
  const getBackend = useTestBackend(factory)

  it('requires password on rule create, delete, and pending-change cancel once enabled', async () => {
    const { app } = getBackend()
    expect(await callApi(app, { method: 'GET', path: '/rule-protection' })).toEqual({
      status: 200,
      json: { enabled: false, questions: [] },
    })

    const enabled = await callApi(app, {
      method: 'POST',
      path: '/rule-protection/enable',
      body: { password: 'segredo-123', securityQuestions: QUESTIONS },
    })
    expect(enabled).toEqual({
      status: 200,
      json: { enabled: true, questions: QUESTIONS.map((item) => item.question) },
    })

    const missing = await callApi(app, { method: 'POST', path: '/rules', body: SITE_RULE_BODY })
    expect(missing.status).toBe(403)
    expect(missing.json).toMatchObject({ code: 'rule-protection-password-required' })

    const wrong = await callApi(app, {
      method: 'POST',
      path: '/rules',
      headers: { 'x-rule-protection-password': 'errada' },
      body: SITE_RULE_BODY,
    })
    expect(wrong.status).toBe(403)
    expect(wrong.json).toMatchObject({ code: 'rule-protection-password-invalid' })

    const created = await callApi(app, {
      method: 'POST',
      path: '/rules',
      headers: { 'x-rule-protection-password': 'segredo-123' },
      body: SITE_RULE_BODY,
    })
    expect(created.status).toBe(201)

    const blockedRemove = await callApi(app, {
      method: 'POST',
      path: `/rules/${SITE_RULE_ID}/removal-requests`,
    })
    expect(blockedRemove.status).toBe(403)

    const removed = await callApi(app, {
      method: 'POST',
      path: `/rules/${SITE_RULE_ID}/removal-requests`,
      headers: { 'x-rule-protection-password': 'segredo-123' },
    })
    expect(removed.status).toBe(200)

    const blockedCancel = await callApi(app, {
      method: 'DELETE',
      path: `/pending-changes/${SITE_RULE_ID}`,
    })
    expect(blockedCancel.status).toBe(403)

    const canceled = await callApi(app, {
      method: 'DELETE',
      path: `/pending-changes/${SITE_RULE_ID}`,
      headers: { 'x-rule-protection-password': 'segredo-123' },
    })
    expect(canceled.status).toBe(204)
  })

  it('recovers password using all 3 answers and disables with valid password', async () => {
    const { app } = getBackend()
    await callApi(app, {
      method: 'POST',
      path: '/rule-protection/enable',
      body: { password: 'antiga-1', securityQuestions: QUESTIONS },
    })

    const badRecovery = await callApi(app, {
      method: 'POST',
      path: '/rule-protection/recover-password',
      body: { answers: ['rex', 'rio', 'pizza'], newPassword: 'nova-senha' },
    })
    expect(badRecovery.status).toBe(403)
    expect(badRecovery.json).toMatchObject({ code: 'rule-protection-recovery-invalid' })

    const okRecovery = await callApi(app, {
      method: 'POST',
      path: '/rule-protection/recover-password',
      body: { answers: ['  rex ', 'são   paulo', 'PIZZA'], newPassword: 'nova-senha' },
    })
    expect(okRecovery.status).toBe(200)

    const badDisable = await callApi(app, {
      method: 'POST',
      path: '/rule-protection/disable',
      body: { password: 'antiga-1' },
    })
    expect(badDisable.status).toBe(403)

    const disabled = await callApi(app, {
      method: 'POST',
      path: '/rule-protection/disable',
      body: { password: 'nova-senha' },
    })
    expect(disabled).toEqual({ status: 200, json: { enabled: false, questions: [] } })
  })
})
