import { createMiddleware } from 'hono/factory'
import type { CheckAccountDeletionUseCase } from '../../accounts/use-cases/CheckAccountDeletionUseCase'
import type { ApiEnv } from '../app/ApiEnv'

export function rejectDeletedAccount(checkAccountDeletion: CheckAccountDeletionUseCase) {
  return createMiddleware<ApiEnv>(async (context, next) => {
    const deletionState = await checkAccountDeletion.readDeletionState(context.var.user.userId)
    if (deletionState === 'started') {
      return context.json(
        { error: 'account deletion in progress', code: 'account-deletion-in-progress' },
        409,
      )
    }
    if (deletionState === 'finished') {
      return context.json({ error: 'account deleted', code: 'account-deleted' }, 410)
    }
    await next()
  })
}
