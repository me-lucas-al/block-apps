import { Hono } from 'hono'
import { rejectDeletedAccount } from '../auth/rejectDeletedAccount'
import { requireAuthenticatedUser } from '../auth/requireAuthenticatedUser'
import { respondToError } from '../errors/respondToError'
import { respondToNotFound } from '../errors/respondToNotFound'
import { createDnsRoutes } from '../routes/createDnsRoutes'
import { createDevicesRoutes } from '../routes/createDevicesRoutes'
import { createGroupsRoutes } from '../routes/createGroupsRoutes'
import { createPendingChangesRoutes } from '../routes/createPendingChangesRoutes'
import { createProfilePhotoRoutes } from '../routes/createProfilePhotoRoutes'
import { createRuleProtectionRoutes } from '../routes/createRuleProtectionRoutes'
import { createRulesRoutes } from '../routes/createRulesRoutes'
import type { ApiEnv } from './ApiEnv'
import type { ApiUseCases } from './ApiUseCases'

const PROTECTED_PATHS = [
  '/rules/*',
  '/groups',
  '/groups/*',
  '/profile/photo',
  '/profile/photo/*',
  '/pending-changes/*',
  '/devices/*',
  '/dns/*',
  '/rule-protection',
  '/rule-protection/*',
]

export function createApiApp(useCases: ApiUseCases) {
  const app = new Hono<ApiEnv>()
  app.onError(respondToError)
  app.notFound(respondToNotFound)

  app.get('/health', (context) => context.json({ status: 'ok' }))

  const rejectDeletedUser = rejectDeletedAccount(useCases.checkAccountDeletion)
  for (const protectedPath of PROTECTED_PATHS) {
    app.use(protectedPath, requireAuthenticatedUser, rejectDeletedUser)
  }
  app.route('/rules', createRulesRoutes(useCases))
  app.route('/groups', createGroupsRoutes(useCases))
  app.route('/profile/photo', createProfilePhotoRoutes(useCases))
  app.route('/pending-changes', createPendingChangesRoutes(useCases))
  app.route('/devices', createDevicesRoutes(useCases))
  app.route('/dns', createDnsRoutes(useCases))
  app.route('/rule-protection', createRuleProtectionRoutes(useCases))

  return app
}
