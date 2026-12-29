import { beforeEach, describe, expect, it, vi } from 'vitest'
import { SecureDisclosureConsentStore } from '../SecureDisclosureConsentStore'

const storedTexts = vi.hoisted(() => new Map<string, string>())

vi.mock('expo-secure-store', () => ({
  getItemAsync: async (key: string) => storedTexts.get(key) ?? null,
  setItemAsync: async (key: string, text: string) => void storedTexts.set(key, text),
}))

const STORAGE_KEY = 'block_apps_accessibility_disclosure_version'

describe('SecureDisclosureConsentStore', () => {
  beforeEach(() => storedTexts.clear())

  it('has no accepted version before the first consent', async () => {
    expect(await new SecureDisclosureConsentStore().loadAcceptedVersion()).toBeNull()
  })

  it('loads the version that was saved', async () => {
    await new SecureDisclosureConsentStore().saveAcceptedVersion(3)
    expect(await new SecureDisclosureConsentStore().loadAcceptedVersion()).toBe(3)
  })

  it('ignores a stored text that is not a version', async () => {
    storedTexts.set(STORAGE_KEY, 'yes')
    expect(await new SecureDisclosureConsentStore().loadAcceptedVersion()).toBeNull()
  })
})
