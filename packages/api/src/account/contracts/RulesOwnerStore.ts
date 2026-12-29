export interface RulesOwnerStore {
  loadOwnerId(): Promise<string | null>
  saveOwnerId(ownerId: string): Promise<void>
  clearOwnerId(): Promise<void>
}
