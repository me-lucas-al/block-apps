export type AccountDeletionState = 'started' | 'finished'

export interface DeletedAccountStore {
  saveDeletionState(userId: string, state: AccountDeletionState, changedAt: string): Promise<void>
  readDeletionState(userId: string): Promise<AccountDeletionState | null>
}
