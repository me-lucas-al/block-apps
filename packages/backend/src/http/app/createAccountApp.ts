import { Hono } from 'hono'
import { requireAuthenticatedUser } from '../auth/requireAuthenticatedUser'
import { respondToError } from '../errors/respondToError'
import { respondToNotFound } from '../errors/respondToNotFound'
import { readUserIdParam } from '../parsing/fields/readUserIdParam'
import { forbidResponseCaching } from '../responses/forbidResponseCaching'
import type { AccountUseCases } from './AccountUseCases'
import type { ApiEnv } from './ApiEnv'

export function createAccountApp(useCases: AccountUseCases) {
  const app = new Hono<ApiEnv>()
  app.onError(respondToError)
  app.notFound(respondToNotFound)

  app.delete('/account', requireAuthenticatedUser, async (context) => {
    await useCases.deleteOwnAccount.deleteOwnAccount(context.var.user.userId)
    return context.body(null, 204)
  })

  app.get('/deleted-accounts/:userId', forbidResponseCaching, async (context) => {
    const deletionState = await useCases.checkAccountDeletion.readDeletionState(
      readUserIdParam(context),
    )
    return context.json({ deleted: deletionState === 'finished' })
  })

  return app
}
