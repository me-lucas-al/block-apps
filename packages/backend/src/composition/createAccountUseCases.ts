import { ConfirmAccountDeletionUseCase } from '../accounts/use-cases/ConfirmAccountDeletionUseCase'
import { DeleteOwnAccountUseCase } from '../accounts/use-cases/DeleteOwnAccountUseCase'
import type { AccountUseCases } from '../http/app/AccountUseCases'
import { LastAdminGuard } from '../users/guards/LastAdminGuard'
import { createAccountRemover } from './createAccountRemover'
import type { AdminCollaborators } from './createAdminUseCases'

export function createAccountUseCases(collaborators: AdminCollaborators): AccountUseCases {
  const accountRemover = createAccountRemover(collaborators)
  return {
    deleteOwnAccount: new DeleteOwnAccountUseCase(
      collaborators.userReader,
      new LastAdminGuard(collaborators.userReader),
      accountRemover,
    ),
    confirmAccountDeletion: new ConfirmAccountDeletionUseCase(
      collaborators.deletedAccountStore,
      collaborators.userReader,
      accountRemover,
    ),
  }
}
