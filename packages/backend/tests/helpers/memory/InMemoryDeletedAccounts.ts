import type {
  AccountDeletionState,
  DeletedAccountStore,
} from '../../../src/accounts/contracts/DeletedAccountStore'

export class InMemoryDeletedAccounts implements DeletedAccountStore {
  private readonly deletionStateByUser = new Map<string, AccountDeletionState>()

  async saveDeletionState(userId: string, state: AccountDeletionState): Promise<void> {
    this.deletionStateByUser.set(userId, state)
  }

  async readDeletionState(userId: string): Promise<AccountDeletionState | null> {
    return this.deletionStateByUser.get(userId) ?? null
  }
}
