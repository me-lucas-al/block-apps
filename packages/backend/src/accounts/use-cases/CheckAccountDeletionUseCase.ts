import type { AccountDeletionState, DeletedAccountStore } from '../contracts/DeletedAccountStore'

export class CheckAccountDeletionUseCase {
  constructor(private readonly deletedAccountStore: DeletedAccountStore) {}

  readDeletionState(userId: string): Promise<AccountDeletionState | null> {
    return this.deletedAccountStore.readDeletionState(userId)
  }
}
