import { createMiddleware } from 'hono/factory'
import type { CheckAccountDeletionUseCase } from '../../accounts/use-cases/CheckAccountDeletionUseCase'
import type { ApiEnv } from '../app/ApiEnv'

export function rejectDeletedAccount(checkAccountDeletion: CheckAccountDeletionUseCase) {
  return createMiddleware<ApiEnv>(async (context, next) => {
    if (await checkAccountDeletion.isAccountDeleted(context.var.user.userId)) {
      return context.json({ error: 'account deleted', code: 'account-deleted' }, 410)
    }
    await next()
  })
}
