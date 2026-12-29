import type { DeletedAccountStore } from '../../../src/accounts/contracts/DeletedAccountStore'

export class InMemoryDeletedAccounts implements DeletedAccountStore {
  private readonly deletedAtByUser = new Map<string, string>()

  async markAccountAsDeleted(userId: string, deletedAt: string): Promise<void> {
    this.deletedAtByUser.set(userId, deletedAt)
  }

  async isAccountDeleted(userId: string): Promise<boolean> {
    return this.deletedAtByUser.has(userId)
  }
}
