import type { RulesOwnerStore } from '@block-apps/api'
import { deleteItemAsync, getItemAsync, setItemAsync } from 'expo-secure-store'

const STORAGE_KEY = 'block_apps_rules_owner_id'

export class SecureRulesOwnerStore implements RulesOwnerStore {
  loadOwnerId(): Promise<string | null> {
    return getItemAsync(STORAGE_KEY)
  }

  async saveOwnerId(ownerId: string): Promise<void> {
    await setItemAsync(STORAGE_KEY, ownerId)
  }

  async clearOwnerId(): Promise<void> {
    await deleteItemAsync(STORAGE_KEY)
  }
}
