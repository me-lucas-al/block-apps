import type { DeletedAccountStore } from '../contracts/DeletedAccountStore'

export class CheckAccountDeletionUseCase {
  constructor(private readonly deletedAccountStore: DeletedAccountStore) {}

  isAccountDeleted(userId: string): Promise<boolean> {
    return this.deletedAccountStore.isAccountDeleted(userId)
  }
}
