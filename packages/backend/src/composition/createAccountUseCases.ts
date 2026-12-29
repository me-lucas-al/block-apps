import { CheckAccountDeletionUseCase } from '../accounts/use-cases/CheckAccountDeletionUseCase'
import { DeleteOwnAccountUseCase } from '../accounts/use-cases/DeleteOwnAccountUseCase'
import type { AccountUseCases } from '../http/app/AccountUseCases'
import { LastAdminGuard } from '../users/guards/LastAdminGuard'
import { createAccountRemover } from './createAccountRemover'
import type { AdminCollaborators } from './createAdminUseCases'

export function createAccountUseCases(collaborators: AdminCollaborators): AccountUseCases {
  return {
    deleteOwnAccount: new DeleteOwnAccountUseCase(
      collaborators.userReader,
      new LastAdminGuard(collaborators.userReader),
      createAccountRemover(collaborators),
    ),
    checkAccountDeletion: new CheckAccountDeletionUseCase(collaborators.deletedAccountStore),
  }
}
