import type { RulesOwnerStore } from '@block-apps/api'

const STORAGE_KEY = 'rulesOwnerId'

export class ChromeRulesOwnerStore implements RulesOwnerStore {
  async loadOwnerId(): Promise<string | null> {
    const stored = await chrome.storage.local.get(STORAGE_KEY)
    return (stored[STORAGE_KEY] as string | undefined) ?? null
  }

  async saveOwnerId(ownerId: string): Promise<void> {
    await chrome.storage.local.set({ [STORAGE_KEY]: ownerId })
  }

  async clearOwnerId(): Promise<void> {
    await chrome.storage.local.remove(STORAGE_KEY)
  }
}
