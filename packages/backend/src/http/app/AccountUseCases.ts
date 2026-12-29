import type { CheckAccountDeletionUseCase } from '../../accounts/use-cases/CheckAccountDeletionUseCase'
import type { DeleteOwnAccountUseCase } from '../../accounts/use-cases/DeleteOwnAccountUseCase'

export type AccountUseCases = {
  readonly deleteOwnAccount: DeleteOwnAccountUseCase
  readonly checkAccountDeletion: CheckAccountDeletionUseCase
}
