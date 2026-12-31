import { Hono } from 'hono'
import { requireRuleProtectionPassword } from '../auth/requireRuleProtectionPassword'
import { readRuleIdParam } from '../parsing/fields/readRuleIdParam'
import type { ApiEnv } from '../app/ApiEnv'
import type { ApiUseCases } from '../app/ApiUseCases'
import { parseNewRuleBody } from '../parsing/bodies/parseNewRuleBody'
import { parseRuleContent } from '../parsing/bodies/parseRuleContent'
import { readJsonBody } from '../parsing/bodies/readJsonBody'

export function createRulesRoutes(useCases: ApiUseCases) {
  const routes = new Hono<ApiEnv>()
  const verifyProtection = requireRuleProtectionPassword(useCases.verifyRuleProtectionPassword)

  routes.get('/', async (context) => {
    const rules = await useCases.listBlockRules.listBlockRules(context.var.user.userId)
    return context.json(rules)
  })

  routes.post('/', verifyProtection, async (context) => {
    const input = parseNewRuleBody(await readJsonBody(context))
    const rule = await useCases.createBlockRule.createBlockRule(context.var.user.userId, input)
    return context.json(rule, 201)
  })

  routes.post('/:ruleId/update-requests', verifyProtection, async (context) => {
    const content = parseRuleContent(await readJsonBody(context))
    const outcome = await useCases.requestRuleUpdate.requestRuleUpdate(
      context.var.user.userId,
      readRuleIdParam(context),
      content,
    )
    return context.json(outcome)
  })

  routes.post('/:ruleId/removal-requests', verifyProtection, async (context) => {
    const change = await useCases.requestRuleRemoval.requestRuleRemoval(
      context.var.user.userId,
      readRuleIdParam(context),
    )
    return context.json(change)
  })

  routes.post('/:ruleId/selection-removal-requests', verifyProtection, async (context) => {
    const change = await useCases.requestSelectionRemoval.requestSelectionRemoval(
      context.var.user.userId,
      readRuleIdParam(context),
    )
    return context.json(change)
  })

  return routes
}
