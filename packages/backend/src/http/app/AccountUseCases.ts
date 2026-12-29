import type { ConfirmAccountDeletionUseCase } from '../../accounts/use-cases/ConfirmAccountDeletionUseCase'
import type { DeleteOwnAccountUseCase } from '../../accounts/use-cases/DeleteOwnAccountUseCase'

export type AccountUseCases = {
  readonly deleteOwnAccount: DeleteOwnAccountUseCase
  readonly confirmAccountDeletion: ConfirmAccountDeletionUseCase
}
