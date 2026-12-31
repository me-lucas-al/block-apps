import { Hono } from 'hono'
import type { ApiEnv } from '../app/ApiEnv'
import type { ApiUseCases } from '../app/ApiUseCases'
import {
  parseChangeRuleProtectionPasswordBody,
  parseEnableRuleProtectionBody,
  parsePasswordOnlyBody,
  parseRecoverRuleProtectionPasswordBody,
} from '../parsing/bodies/parseRuleProtectionBodies'
import { readJsonBody } from '../parsing/bodies/readJsonBody'
import { forbidResponseCaching } from '../responses/forbidResponseCaching'

export function createRuleProtectionRoutes(useCases: ApiUseCases) {
  const routes = new Hono<ApiEnv>()
  routes.use('*', forbidResponseCaching)

  routes.get('/', async (context) => {
    const status = await useCases.readRuleProtection.readStatus(context.var.user.userId)
    return context.json(status)
  })

  routes.post('/enable', async (context) => {
    const { password, securityQuestions } = parseEnableRuleProtectionBody(await readJsonBody(context))
    const status = await useCases.enableRuleProtection.enable(
      context.var.user.userId,
      password,
      securityQuestions,
    )
    return context.json(status)
  })

  routes.post('/disable', async (context) => {
    const { password } = parsePasswordOnlyBody(await readJsonBody(context))
    const status = await useCases.disableRuleProtection.disable(context.var.user.userId, password)
    return context.json(status)
  })

  routes.post('/change-password', async (context) => {
    const { currentPassword, newPassword } = parseChangeRuleProtectionPasswordBody(
      await readJsonBody(context),
    )
    const status = await useCases.changeRuleProtectionPassword.changePassword(
      context.var.user.userId,
      currentPassword,
      newPassword,
    )
    return context.json(status)
  })

  routes.post('/recover-password', async (context) => {
    const { answers, newPassword } = parseRecoverRuleProtectionPasswordBody(
      await readJsonBody(context),
    )
    const status = await useCases.recoverRuleProtectionPassword.recoverPassword(
      context.var.user.userId,
      answers,
      newPassword,
    )
    return context.json(status)
  })

  routes.post('/verify', async (context) => {
    const { password } = parsePasswordOnlyBody(await readJsonBody(context))
    await useCases.verifyRuleProtectionPassword.verifyIfEnabled(context.var.user.userId, password)
    return context.json({ valid: true })
  })

  return routes
}
