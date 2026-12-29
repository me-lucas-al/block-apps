import { getItemAsync, setItemAsync } from 'expo-secure-store'
import type { DisclosureConsentStore } from '../../ports/disclosure/DisclosureConsentStore'

const STORAGE_KEY = 'block_apps_accessibility_disclosure_version'

export class SecureDisclosureConsentStore implements DisclosureConsentStore {
  async loadAcceptedVersion(): Promise<number | null> {
    const storedVersion = Number(await getItemAsync(STORAGE_KEY))
    return Number.isInteger(storedVersion) && storedVersion > 0 ? storedVersion : null
  }

  async saveAcceptedVersion(version: number): Promise<void> {
    await setItemAsync(STORAGE_KEY, String(version))
  }
}
