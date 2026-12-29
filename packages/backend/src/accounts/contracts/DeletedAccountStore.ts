export interface DeletedAccountStore {
  markAccountAsDeleted(userId: string, deletedAt: string): Promise<void>
  isAccountDeleted(userId: string): Promise<boolean>
}
